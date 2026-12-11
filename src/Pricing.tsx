import React from "react";
import { ArrowUpRight } from "lucide-react";

const tiers = [
  { name: "Simple design", price: 200, detail: "One bold motif, a set of initials, or clean linework." },
  { name: "Extra design", price: 250, detail: "A central motif with shading and ornamental accents." },
  { name: "Complex design", price: 300, detail: "Layered motifs and intricate details across a larger composition." },
];

export default function Pricing() {
  return (
    <section id="pricing" className="wrap section" aria-labelledby="pricing-title">
      <style>{`
        .engrave-rates { display:grid; grid-template-columns:repeat(3,minmax(0,1fr)); gap:clamp(12px,2vw,24px); margin-top:28px; }
        .engrave-rate { display:flex; flex-direction:column; min-width:0; overflow:hidden; background:#151515; border:1px solid #363636; border-radius:16px; }
        .engrave-rate h3 { margin:0; padding:20px 22px 16px; background:linear-gradient(110deg,#282024,#171717 72%); color:#fff; font:italic 800 clamp(1.6rem,2.7vw,2.6rem)/1 "Barlow Condensed",sans-serif; text-transform:uppercase; }
        .engrave-rate__body { flex:1; display:flex; flex-direction:column; align-items:stretch; padding:20px 22px 10px; border-top:2px solid #bb1b2b; }
        .engrave-rate .rate-amount { color:#fafafa; margin:0; font:700 clamp(2.8rem,4vw,4rem)/.95 "Barlow Condensed",sans-serif; }
        .rate-amount span { font:600 .76rem Inter,sans-serif; color:#c8c8cc; }
        .engrave-rate .rate-note { color:#b5b5bd; margin:8px 0 16px; font-size:.78rem; line-height:1.45; }
        .engrave-rate .rate-detail { color:#ececef; margin:0 0 20px; font-size:.95rem; }
        .engrave-rate a { display:flex; align-items:center; justify-content:space-between; min-height:48px; gap:10px; margin-top:auto; border-top:1px solid #363636; font-weight:600; color:#fff; }
        .engrave-rate a svg { color:#ff5564; }
        .engrave-rate a:hover { text-decoration:underline; }
        .engrave-rate a:focus-visible { outline:2px solid white; outline-offset:2px; }
        @media(max-width:760px) { .engrave-rates { grid-template-columns:1fr; } }
      `}</style>
      <h2 id="pricing-title" className="sectiontitle"><i aria-hidden="true" />DESIGN PRICING</h2>
      <p style={{ marginTop: 8 }}>Estimated prices by design complexity.</p>
      <div className="engrave-rates">
        {tiers.map(({ name, price, detail }) => (
          <article className="engrave-rate" key={name}>
            <h3>{name}</h3>
            <div className="engrave-rate__body">
              <p className="rate-amount">{price} <span>MAD</span></p>
              <p className="rate-note">Exact price depends on the complexity of the design.</p>
              <p className="rate-detail">{detail}</p>
              <a aria-label={'Get a WhatsApp quote for ' + name.toLowerCase()}
                href={'https://wa.me/212752820602?text=' + encodeURIComponent("Hi ENGRAVE! I'm interested in the " + name.toLowerCase() + " option. Can I share my idea for a quote?")}>
                Get a quote <ArrowUpRight size={19} aria-hidden="true" />
              </a>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
