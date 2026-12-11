import Portfolio from "./Portfolio";
import React, { useEffect, useRef, useState } from "react";
import {
  Menu, Play, Pause, Volume2, VolumeX,
  X,
  Plus,
  PenTool,
  ScanLine,
  Layers,
  Instagram,
  Fingerprint,
  Focus,
  PencilRuler,
  MessagesSquare,
} from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import Pricing from "./Pricing";
const wa =
  "https://wa.me/212752820602?text=Hello%20ENGRAVE%21%20I%27m%20interested%20in%20customizing%20my%20helmet%20or%20visor.";
const imageFor = (i: number) => "/images/style-" + i + ".webp";
const services = [
  {
    title: "Helmet Customization",
    copy: "Personalized artwork designed around your helmet and identity.",
    image: "/images/original-work/helmet.jpeg",
    Icon: Layers,
  },
  {
    title: "Visor Customization",
    copy: "Unique artistic details for compatible visors.",
    image: "/images/visor-detail.webp",
    Icon: ScanLine,
  },
  {
    title: "Custom Designs",
    copy: "Bring your own concept, illustration or inspiration to life.",
    image: "/images/original-work/costum.jpeg",
    Icon: PenTool,
  },
];
const steps = [
  ["Contact us", "Start a conversation on WhatsApp."],
  ["Share your vision", "Send your design, inspiration or helmet details."],
  [
    "Confirm your design",
    "Discuss customization possibilities, compatibility, pricing and details.",
  ],
  ["Get your custom artwork", "Bring your personal style to life."],
];
const faq = [
  [
    "Can I choose my own design?",
    "Yes. Send a sketch, a reference image or a description on WhatsApp. We’ll discuss how to adapt it to your equipment.",
  ],
  [
    "How much does customization cost?",
    "Your quote depends on the equipment, artwork size and level of detail. Send photos and your idea for a personalized price.",
  ],
  [
    "How long does customization take?",
    "Timing depends on your equipment and the complexity of your design. We’ll discuss the estimated turnaround before you confirm.",
  ],
  [
    "Can every helmet or visor be customized?",
    "Compatibility depends on the model, material and requested artwork. Customization must respect manufacturer safety requirements, equipment integrity and visor visibility. Share the model and photos so we can review the options.",
  ],
  [
    "How do I place an order?",
    "Tap “Get a Quote” to open WhatsApp. Send your helmet or visor details and your idea. We’ll agree on the design, price and timing with you before you place the order.",
  ],
];
function WAIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.65"
    >
      <path d="M20.8 11.8a8.8 8.8 0 0 1-13.1 7.7l-5 1.3 1.3-4.9a8.8 8.8 0 1 1 16.8-4.1Z" />
      <path
        fill="currentColor"
        stroke="none"
        d="M8 7c.3-.3 1-.3 1.2.1l1 2c.2.4-.3.9-.8 1.4.8 1.7 2.2 3 4 3.7.5-.6.9-1.5 1.4-1.3l2.1 1c.6.3.1 1.8-.6 2.3-1.1.8-2.7.5-5.2-1-2.3-1.5-4.3-3.8-4.4-5.6C6.6 8.6 7.2 7.6 8 7Z"
      />
    </svg>
  );
}
function WhatsApp({
  children,
  className = "btn",
  label,
}: {
  children?: React.ReactNode;
  className?: string;
  label?: string;
}) {
  return (
    <a href={wa} className={className} aria-label={label}>
      <WAIcon />
      {children}
    </a>
  );
}
function Logo() {
  return (
    <a className="logo" href="#home" aria-label="ENGRAVE home">
      <img alt="ENGRAVE" src="/images/engrave.png" width="564" height="137" />
    </a>
  );
}
const links = [
  ["Home", "home"],
  ["Our Work", "work"],
  ["How It Works", "process"],
  ["FAQ", "faq"],
];
function Header() {
  const [open, setOpen] = useState(false),
    [active, setActive] = useState("home");
  useEffect(() => {
    const update = () => {
      let current = "home";
      links.forEach(([, id]) => {
        if (
          (document.getElementById(id)?.getBoundingClientRect().top ?? 9999) <
          innerHeight * 0.48
        )
          current = id;
      });
      setActive(current);
    };
    update();
    addEventListener("scroll", update, { passive: true });
    return () => removeEventListener("scroll", update);
  }, []);
  return (
    <header>
      <div className="wrap navrow">
        <Logo />
        <nav
          id="main-menu"
          className={open ? "open" : ""}
          aria-label="Main navigation"
          onKeyDown={(e) => {
            if (e.key === "Escape") {
              setOpen(false);
              document.getElementById("menu-toggle")?.focus();
            }
          }}
        >
          {links.map(([name, id]) => (
            <a
              href={"#" + id}
              className={active === id ? "active" : ""}
              onClick={() => setOpen(false)}
              key={id}
            >
              {name}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <WhatsApp className="btn quote">Get a Quote</WhatsApp>
          <button
            id="menu-toggle"
            className="menu-toggle"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-controls="main-menu"
            aria-expanded={open}
            onClick={() => setOpen(!open)}
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </div>
    </header>
  );
}
function Title({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="sectiontitle">
      <i />
      {children}
    </h2>
  );
}
function StudioFilm() {
  const film = useRef<HTMLVideoElement>(null);
  const [finished, setFinished] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(true);
  const [remaining, setRemaining] = useState(10);

  const [auto, setAuto] = useState(true);
  const [loop, setLoop] = useState(false);
  const [needsPlay, setNeedsPlay] = useState(false);

  useEffect(() => {
    const clip = film.current;
    if (!clip) return;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    function preference() {
      setLoop(!motion.matches);
    }
    clip.defaultMuted = true;
    clip.muted = true;
    preference();
    motion.addEventListener("change", preference);
    return () => {
      motion.removeEventListener("change", preference);
    };
  }, []);

  useEffect(() => {
    const clip = film.current;
    if (!clip || !auto) return;
    const start = () => {
      if (clip.paused && document.visibilityState === "visible") {
        void clip.play().catch(error => {
          if (error?.name === "NotAllowedError") setNeedsPlay(true);
        });
      }
    };
    start();
    clip.addEventListener("canplay", start);
    document.addEventListener("visibilitychange", start);
    return () => {
      clip.removeEventListener("canplay", start);
      document.removeEventListener("visibilitychange", start);
    };
  }, [auto, finished]);

  if (finished) return null;
  return (
    <div className="studio-trailer" aria-label="ENGRAVE studio trailer" role="group">
      <style>{`
        .studio-trailer { position:relative; width:100%; max-width:320px; aspect-ratio:16/9; border-radius:18px; isolation:isolate; box-shadow:0 5px 24px #0008; overflow:hidden; border:1px solid #383838; background:#080808; color:white; }
        .studio-trailer video { display:block; width:100%; height:100%; object-fit:contain; }
        .studio-trailer .trailer-label { position:absolute; top:4px; left:5px; background:#101010e8;
          padding:4px 9px; border-left:2px solid #e11d2e; font-size:12px; }
        .studio-trailer .trailer-controls { position:absolute; inset:auto 0 0; padding:0 4px;
          display:flex; align-items:center; gap:4px; background:linear-gradient(transparent,#080808eb); }
        .studio-trailer button { width:44px; height:44px; display:grid; place-items:center; color:white; border-radius:10px; }
        .studio-trailer .skip-trailer { margin-left:auto; }
      `}</style>
      <video ref={film} src="/videos/welcomeVid.mp4" autoPlay={auto} playsInline loop={loop} muted={muted}
        preload="auto" aria-label="Welcome to ENGRAVE"
        onTimeUpdate={({currentTarget: clip}) => {
          if (Number.isFinite(clip.duration)) setRemaining(Math.max(0, Math.round(clip.duration - clip.currentTime)));
        }}
        onPlay={() => { setPlaying(true); setNeedsPlay(false); }} onPause={() => setPlaying(false)}
        onError={() => setFinished(true)} onEnded={() => { setPlaying(false); setAuto(false); }} />
      <span className="trailer-label">{needsPlay ? "Tap ▶ to start" : "Studio trailer · 0:" + String(remaining).padStart(2, "0")}</span>
      <div className="trailer-controls">
        <button type="button" aria-label={playing ? "Pause" : "Play"} onClick={() => {
          const clip = film.current;
          if (!clip) return;
          if (clip.paused) void clip.play().catch(() => { clip.controls = true; });
          else { setAuto(false); clip.pause(); }
        }}>{playing ? <Pause size={18} aria-hidden="true" /> : <Play size={18} aria-hidden="true" />}</button>
        <button type="button" aria-label={muted ? "Unmute trailer" : "Mute trailer"}
          onClick={() => {
            const clip = film.current;
            if (!clip) return;
            clip.muted = !clip.muted;
            setMuted(clip.muted);
            if (!clip.muted && clip.paused) void clip.play().catch(() => {});
          }}>{muted ? <VolumeX size={18} aria-hidden="true" /> : <Volume2 size={18} aria-hidden="true" />}</button>
        <button type="button" className="skip-trailer" onClick={() => setFinished(true)} aria-label="Close trailer"><X size={18} aria-hidden="true" /></button>
      </div>
    </div>
  );
}
function Hero() {
  const reduce = useReducedMotion();
  return (
    <section id="home" className="hero">
      <div className="wrap hero-grid">
        <motion.div
          initial={false}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: reduce ? 0 : 0.45 }}
          className="intro"
        >
          <div className="eyebrow">
            <i />
            CUSTOM ENGRAVING &amp; ILLUSTRATION
          </div>
          <h1>
            YOUR HELMET.
            <br />
            <em>YOUR IDENTITY.</em>
          </h1>
          <p>
            Transform your helmet or visor into a unique piece of art. Custom
            designs inspired by your style, personality and passion for riding.
          </p>
          <style>{`
            .hero-conversion { display:grid; grid-template-columns:minmax(0,1fr) minmax(0,1fr); align-items:center; gap:16px; margin-top:26px; }
            .hero-conversion .btn { min-height:60px; padding:10px 16px; font-size:1.05rem; text-align:center; }
            @media(max-width:900px) and (min-width:761px), (max-width:520px) {
              .hero-conversion { grid-template-columns:1fr; gap:16px; }
              .hero-conversion .studio-trailer { justify-self:start; }
            }
          `}</style>
          <div className="hero-conversion">
            <WhatsApp label="Customize yours on WhatsApp">Customize Yours</WhatsApp>
            <StudioFilm />
          </div>
        </motion.div>
        <figure className="hero-art">
          <img
            src="/images/hero.webp"
            alt="Black full-face helmet with silver cyber-sigil artwork, shown as a design concept"
            fetchPriority="high"
          />
          <div className="corner tl" />
          <div className="corner tr" />
          <div className="corner bl" />
          <div className="corner br" />
          <figcaption>
            <span className="stripe" /> CYBER-SIGILISM <b>/</b> HELMET CONCEPT
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
function Services() {
  return (
    <section className="wrap section services">
      <Title>BUILT AROUND YOUR STYLE</Title>
      <div className="three">
        {services.map(({ title, copy, image, Icon }) => (
          <article className="service" key={title}>
            <div className="service-img">
              <img src={image} alt="" loading="lazy" />
            </div>
            <div className="card-copy">
              <Icon size={21} />
              <h3>{title}</h3>
              <p>{copy}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
function Process() {
  return (
    <section className="section wrap" id="process">
      <Title>FROM YOUR IDEA TO YOUR HELMET</Title>
      <div className="steps">
        {steps.map(([title, copy], i) => (
          <article key={title}>
            <span>0{i + 1}</span>
            <h3>{title}</h3>
            <p>{copy}</p>
          </article>
        ))}
      </div>
      <div className="values">
        <h2>WHY ENGRAVE</h2>
        <div>
          {[
            [Fingerprint, "Personalized artwork"],
            [Focus, "Attention to detail"],
            [PencilRuler, "Creative freedom"],
            [MessagesSquare, "Direct communication"],
          ].map(([Icon, name]) => {
            const I = Icon as typeof Fingerprint;
            return (
              <span key={String(name)}>
                <I />
                {String(name)}
              </span>
            );
          })}
        </div>
      </div>
    </section>
  );
}
function FAQ() {
  return (
    <section className="band" id="faq">
      <div className="wrap section faq">
        <Title>FAQ</Title>
        <div>
          {faq.map(([q, a]) => (
            <details key={q} name="faq">
              <summary>
                {q}
                <Plus size={20} />
              </summary>
              <p>{a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
function Footer() {
  return (
    <>
      <section className="final">
        <div className="wrap">
          <h2>
            DON’T JUST RIDE.
            <br />
            <em>RIDE WITH IDENTITY.</em>
          </h2>
          <p>
            Have an idea for your next custom helmet? Tell us about it and let’s
            create something unique.
          </p>
          <WhatsApp>Let’s Talk on WhatsApp</WhatsApp>
          <a className="phone" href={wa}>
            +212 752-820602
          </a>
        </div>
      </section>
      <footer>
        <div className="wrap">
          <div className="footer-row">
            <div>
              <Logo />
              <p>Custom Engraving &amp; Illustration · Morocco</p>
            </div>
            <div className="footer-contact">
              <WhatsApp className="plain">WhatsApp</WhatsApp>
              <a
                className="plain"
                href="https://www.instagram.com/engrave.exe/"
              >
                <Instagram size={17} />
                @engrave.exe
              </a>
            </div>
          </div>
          <div className="footbase">
            <span>© {new Date().getFullYear()} ENGRAVE</span>
            <strong>RIDE IN STYLE.</strong>
          </div>
        </div>
      </footer>
    </>
  );
}
export default function App() {
  return (
    <>
      <a href="#main" className="skip">
        Skip to content
      </a>
      <Header />
      <main id="main">
        <Hero />
        <Services />
        <Portfolio whatsapp={wa} title={<Title>ART THAT RIDES WITH YOU</Title>} />
        <Pricing />
        <Process />
        <FAQ />
      </main>
      <Footer />
      <WhatsApp className="floating" label="Contact ENGRAVE on WhatsApp" />
    </>
  );
}
