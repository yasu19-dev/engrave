import { readFile, writeFile } from "node:fs/promises";
import { build, createServer, loadEnv } from "vite";
import { createElement } from "react";
import { renderToString } from "react-dom/server";

process.env.NODE_ENV = "production";

const env = loadEnv("production", process.cwd(), "SITE_");
const siteUrl = process.env.SITE_URL || env.SITE_URL || process.env.URL;
if (!siteUrl)
  throw new Error(
    "Définis SITE_URL dans .env ou sur ton hébergeur avant le build. Voir README.md.",
  );
const url = new URL(siteUrl);
if (url.protocol !== "https:" || url.href !== url.origin + "/") {
  throw new Error(
    "SITE_URL doit être une origine HTTPS sans chemin, identifiants ni paramètres.",
  );
}
const home = url.href;
const image = home + "images/social-v2.jpg";
const escape = (value) =>
  value
    .replaceAll("&", "&amp;")
    .replaceAll('"', "&quot;")
    .replaceAll("<", "&lt;");
const source = await readFile("index.html", "utf8");
const title = source.match(/<title>(.*?)<\/title>/s)[1];
const description = source.match(/name="description"\s+content="([^"]+)"/)[1];
const business = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": home + "#organization",
      name: "ENGRAVE",
      url: home,
      logo: home + "images/engrave.png",
      telephone: "+212752820602",
      sameAs: ["https://www.instagram.com/engrave.exe/"],
    },
    {
      "@type": "Service",
      "@id": home + "#customization",
      name: "Custom motorcycle helmet and visor artwork",
      provider: { "@id": home + "#organization" },
      areaServed: { "@type": "Country", name: "Morocco" },
      url: home,
    },
  ],
};
const metadata = [
  '<link rel="canonical" href="' + escape(home) + '">',
  '<meta property="og:url" content="' + escape(home) + '">',
  '<meta property="og:title" content="' + title + '">',
  '<meta property="og:description" content="' + description + '">',
  '<meta property="og:image" content="' + escape(image) + '">',
  '<meta property="og:image:width" content="1200">',
  '<meta property="og:image:height" content="630">',
  '<meta name="twitter:image" content="' + escape(image) + '">',
  '<script type="application/ld+json">' +
    JSON.stringify(business).replaceAll("<", "\\u003c") +
    "</script>",
].join("\n");
const server = await createServer({
  appType: "custom",
  server: { middlewareMode: true, hmr: false },
});
let body;
try {
  const { default: App } = await server.ssrLoadModule("/src/App.tsx");
  body = renderToString(createElement(App));
} finally {
  await server.close();
}
await build({
  plugins: [
    {
      name: "engrave-html",
      transformIndexHtml(html) {
        return html
          .replace("<!-- production-seo -->", metadata)
          .replace(
            '<div id="root"></div>',
            () => '<div id="root">' + body + "</div>",
          );
      },
    },
  ],
});
await writeFile(
  "dist/robots.txt",
  "User-agent: *\nAllow: /\n\nSitemap: " + home + "sitemap.xml\n",
);
await writeFile(
  "dist/sitemap.xml",
  '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>' +
    escape(home) +
    "</loc></url></urlset>\n",
);
