import { useRef, useState, type ReactNode } from "react";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import "./portfolio.css";

const filters = ["ALL WORK", "VISOR ENGRAVING", "VISOR ART", "AUTOMOTIVE ART","CAR EMBLEMS", "MIRROR", "METAL"] as const;
type Category = typeof filters[number];
type Project = {
  name: string;
  category: Category;
  description: string;
  pictures: { src: string; alt: string }[];
};
const photo = (file: string, alt: string) => ({ src: "/images/original-work/" + file + ".webp", alt });
const originals: Project[] = [
  { name: "SHADOW THORN", category: "VISOR ENGRAVING", description: "A bold black tribal design featuring sharp, intertwined lines and raw textures. Dark, aggressive and unapologetically individual.",
    pictures: [photo("shadow-thorn", "Black tribal thorns across a visor held in front of a Shark helmet"), photo("shadow-thorn-detail", "Second angle showing the intertwined thorn design on the curved visor")] },
  { name: "SILVER SIGIL", category: "VISOR ENGRAVING", description: "A striking silver engraving inspired by gothic symbolism and cyber-sigil aesthetics, contrasting beautifully with a smoked visor.",
    pictures: [photo("silver-sigil", "Smoked visor with silver pointed sigils engraved along its side")] },
  { name: "SILVER LILIES", category: "VISOR ENGRAVING", description: "Delicate floral engravings intertwined with ornamental chains and gothic details. A balance between elegance and rebellion.",
    pictures: [photo("silver-lilies", "Silver lilies and ornamental chains engraved on a smoked visor"), photo("silver-lilies-detail", "Alternate view of the engraved floral and chain details")] },
  { name: "CRIMSON BLOOM", category: "AUTOMOTIVE ART", description: "Intricate floral engravings on a vibrant red tail light, blending delicate craftsmanship with the bold character of automotive design.",
    pictures: [photo("crimson-bloom", "Floral lines engraved into a red automotive tail light")] },
  { name: "SCARLET VENOM", category: "VISOR ART", description: "A dark spider surrounded by crimson spider lilies, combining gothic imagery, botanical details and dramatic red accents.",
    pictures: [photo("scarlet-venom", "Black spider and crimson spider lilies on a transparent visor")] },
  {
  name: "FLORAL ARTWORK",
  category: "CAR EMBLEMS",
  description: "Fine silver floral engravings frame the lower half of this black-and-white BMW roundel. The curves of the petals and leaves contrast with the sharp geometry of its quartered center.",
  pictures: [
    {
      src: "/images/car-emblems/bmw.jpeg",
      alt: "Front view of the custom car emblem",
    },
  ],
},
{
  name: "SWIRL MOTIF",
  category: "CAR EMBLEMS",
  description: "Engraved scrollwork curls across the Honda H and follows the curve of its outer frame. Polished edges catch the light against the darker grooves.",
  pictures: [
    {
      src: "/images/car-emblems/emblem.jpeg",
      alt: "Close-up of a silver Honda grille badge with curved engravings on the H and outer frame",
    },
  ],
},
];

// Add one entry per finished piece. The first picture is the card cover.
const mirrorMetalProjects: Project[] = [
  {
  name: "CYBERSIGILISM",
  category: "MIRROR",
  description: "A thorn-like sigil climbs the inner edge of this car mirror, its curved lines breaking into sharp points. A smaller engraving echoes the pattern along the lower corner, framing the reflection with a touch of gothic linework.",
  pictures: [
    {
      src: "/images/mirror-metal/retroviseur.jpeg",
      alt: "Car side mirror with thorn-like engravings along the left edge and lower-right corner, reflecting a tree-lined road",
    },
  ],
},
  {
    name: "DRAGON BLOOM",
    category: "MIRROR",
    description: "A hand-engraved mirror featuring an intricate dragon intertwined with delicate floral elements. A fusion of strength, elegance and precision, transforming an ordinary reflective surface into a bold statement of individuality.",
    pictures: [
      { src: "/images/mirror-metal/Dragon2.jpeg", alt: "Dragon Bloom - Hand-engraved dragon and floral mirror" },
      { src: "/images/mirror-metal/Dragon1.png", alt: "Dragon Bloom - Close-up of the intricate hand engraving" },
    ],
  },
  {
  name: "SCROLL WORK",
  category: "METAL",
  description: "Flame-like scrolls wrap around the polished metal. Finely stippled engraving gives each curve a soft texture against the mirror finish.",
  pictures: [
    {
      src: "/images/mirror-metal/metal.jpeg",
      alt: "Close-up of flame-like scrollwork engraved around a polished metal cylinder",
    },
  ],
},
  
   {
  name: "SAKURA BLADE",
  category: "METAL",
  description: "Inspired by the timeless beauty of Japanese cherry blossoms, this engraved steel knife features delicate floral branches and drifting petals. A refined fusion of Japanese aesthetics, precision craftsmanship, and artistic expression, transforming an everyday blade into a unique piece of functional art.",
  pictures: [
    {
      src: "/images/mirror-metal/knifeSakura.png",
      alt: "Sakura Blade - Japanese knife with intricate cherry blossom engraving"
    },
  ],
},



];

export default function Portfolio({ whatsapp, title }: { whatsapp: string; title: ReactNode }) {
  const [filter, setFilter] = useState<Category>("ALL WORK");
  const [project, setProject] = useState<Project>(originals[0]);
  const [index, setIndex] = useState(0);
  const dialog = useRef<HTMLDialogElement>(null);
  const touch = useRef<{ x: number; y: number } | null>(null);
  const works = originals.filter(p => filter === "ALL WORK" || filter === p.category);
  const showMirrorMetal = filter === "ALL WORK" || filter === "MIRROR" || filter === "METAL";
  const materialProjects = mirrorMetalProjects.filter(p => filter === "ALL WORK" || filter === p.category);
  const material = filter === "MIRROR" ? "mirror" : filter === "METAL" ? "metal" : "mirror or metal";
  const mirrorInquiry = new URL(whatsapp);
  mirrorInquiry.searchParams.set("text", `Hi ENGRAVE! I'm interested in a custom ${material} engraving.`);
  const picture = project.pictures[index];
  function cycle(direction: number) {
    setIndex(i => (i + direction + project.pictures.length) % project.pictures.length);
  }
  function card(p: Project) {
    return <button className="work-tile" key={p.name} type="button" aria-label={'View ' + p.name + ', original artwork'}
      onClick={() => { setProject(p); setIndex(0); dialog.current?.showModal(); }}>
      <img src={p.pictures[0].src} alt={p.pictures[0].alt} loading="lazy" decoding="async" />
      <span className="work-badge">Original Artwork</span>
      {p.pictures.length > 1 && <span className="work-count">{p.pictures.length} photos</span>}
      <span className="work-caption"><small>{p.category}</small><strong>{p.name}</strong></span>
      <Expand className="work-expand" size={17} aria-hidden="true" />
    </button>;
  }
  const inquiry = new URL(whatsapp);
  inquiry.searchParams.set("text", "Hi ENGRAVE! I'm interested in a custom design inspired by " + project.name + ".");
  return <section id="work" className="band engrave-work">
    <div className="wrap section">
      {title}
      <p className="work-lead">More than customization. A signature.</p>
      <p className="work-intro">Explore original visor engravings, custom helmet art and automotive creations. Every design is an expression of individuality, crafted for those who refuse to blend in.</p>
      <div className="work-filters" role="group" aria-label="Filter portfolio">
        {filters.map(f => <button key={f} type="button" aria-pressed={f === filter} onClick={() => setFilter(f)}>{f}</button>)}
      </div>
      <div key={filter} className="work-results">
        {works.length > 0 && <section aria-labelledby="original-heading"><h3 id="original-heading">/ ORIGINAL WORK</h3>
          <p>Real craftsmanship. Real details. One-of-a-kind creations.</p>
          <div className="work-grid">{works.map(card)}
            {filter === "ALL WORK" && <article className="work-cta"><h4>YOUR IDEA. OUR ART.</h4><p>Something different in mind? Let's turn your vision into a one-of-a-kind creation.</p><a className="btn" href={whatsapp}>START YOUR CUSTOM DESIGN</a></article>}
          </div></section>}
        {showMirrorMetal && (
          <section aria-labelledby="mirror-metal-heading">
            <h3 id="mirror-metal-heading">/ BEYOND THE ORDINARY</h3>
            <h4 style={{ marginTop: "1rem" }}>{filter === "ALL WORK" ? "MIRROR & METAL" : filter} ENGRAVING</h4>
            <p>From polished metal to mirror glass, take your signature beyond the helmet. Tell us about your piece and the design you have in mind.</p>
            {materialProjects.length > 0 && (
              <div className="work-grid">{materialProjects.map(card)}</div>
            )}
            <a className="btn" style={{ marginTop: "1rem" }} href={mirrorInquiry.href}>DISCUSS YOUR DESIGN</a>
          </section>
        )}
      </div>
    </div>
    <dialog ref={dialog} className="work-modal" aria-labelledby="work-project-name"
      onKeyDown={e => { if (["ArrowLeft","ArrowRight"].includes(e.key)) { e.preventDefault(); cycle(e.key === "ArrowRight" ? 1 : -1); } }}
      onClick={e => { if (e.target === e.currentTarget) dialog.current?.close(); }}>
      <div className="work-sheet">
        <button type="button" className="work-close" aria-label="Close project" onClick={() => dialog.current?.close()}><X /></button>
        <div className="work-stage" onTouchStart={e => { touch.current = e.touches.length === 1 ? {x:e.touches[0].clientX, y:e.touches[0].clientY} : null; }}
          onTouchCancel={() => { touch.current = null; }}
          onTouchEnd={e => {
            const start = touch.current; touch.current = null;
            if (!start) return;
            const dx = e.changedTouches[0].clientX - start.x;
            if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(e.changedTouches[0].clientY - start.y)) cycle(dx < 0 ? 1 : -1);
          }}>
          <img src={picture.src} alt={picture.alt} loading="lazy" />
          {project.pictures.length > 1 && <><button type="button" aria-label="Previous photo" onClick={() => cycle(-1)}><ChevronLeft /></button>
            <button type="button" aria-label="Next photo" onClick={() => cycle(1)}><ChevronRight /></button></>}
          <span className="work-index" aria-live="polite">{index + 1} / {project.pictures.length}</span>
        </div>
        <div className="work-details"><small>Original Artwork · {project.category}</small>
          <h3 id="work-project-name">{project.name}</h3><p>{project.description}</p>
          <a href={inquiry.href} className="btn">REQUEST A SIMILAR DESIGN</a></div>
      </div>
    </dialog>
  </section>;
}
