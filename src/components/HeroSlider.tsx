// Hero工廠 H10 Editorial Cover — magazine-cover masthead on the designed slide,
// then full-bleed painting details, each with its own issue number, copy and entrance.
import type React from "react";
import { Link } from "react-router-dom";
import { HeroStage, type HeroSlide } from "@/components/hero-stage";
import emitFlow2508 from "@/assets/emit-flow-2508.webp";
import emitFlow1706 from "@/assets/emit-flow-1706.webp";
import emitFlow2510 from "@/assets/emit-flow-2510.webp";
import emitFlow1302 from "@/assets/emit-flow-1302.webp";

// Fixed header is 60px (mobile) / 64px (md+); the hero sits below it.
// Phone: 100svh − 60 − 120. Laptop: 100svh − 64 − 64 so the next section peeks.
const HERO_H =
  "h-[max(440px,min(560px,calc(100svh-180px)))] md:h-[min(70svh,640px)] lg:h-[max(460px,min(80svh,750px,calc(100svh-128px)))]";

const IVORY = "#F7F5F0";
const btnSolid =
  "inline-flex items-center justify-center h-11 px-7 text-xs tracking-widest uppercase bg-[#F7F5F0] text-[#2E3238] hover:bg-white transition-colors";
const btnLine =
  "inline-flex items-center justify-center h-11 px-7 text-xs tracking-widest uppercase border border-[#F7F5F0]/50 text-[#F7F5F0] hover:bg-[#F7F5F0]/10 transition-colors";

function Buttons({ primary, secondary }: { primary: [string, string]; secondary: [string, string] }) {
  return (
    <div data-hero-in className="mt-8 flex flex-wrap gap-3">
      <Link to={primary[1]} className={btnSolid}>{primary[0]}</Link>
      <Link to={secondary[1]} className={`${btnLine} max-sm:hidden`}>{secondary[0]}</Link>
    </div>
  );
}

/* Slide 1 — the cover */
function Cover() {
  return (
    <div className="mx-auto flex h-full max-w-[1320px] flex-col px-6 pb-16 pt-6 md:px-12 md:pt-8" style={{ color: IVORY }}>
      <div data-hero-in className="flex items-center justify-between border-b border-[#F7F5F0]/25 pb-3 font-sans text-[11px] uppercase tracking-[0.28em] text-[#F7F5F0]/70">
        <span>No. 01 · Vancouver</span>
        <span className="hidden sm:inline">The Emit Flow Series · 2011–2025</span>
        <span>林漢章</span>
      </div>
      <div className="grid flex-1 items-center gap-10 md:grid-cols-[1.25fr_1fr]">
        <div>
          <h1 data-hero-title className="font-serif font-light leading-[0.86] tracking-[-0.02em] text-[clamp(48px,min(10.5vw,14svh),128px)]">
            John<br />Han-Chang<br /><em className="font-normal">Lin</em>
          </h1>
          <div data-hero-in className="mt-6 flex flex-wrap items-baseline gap-x-6 gap-y-1 font-serif text-xl italic text-[#F7F5F0]/85 md:text-2xl">
            <span>Color as Meditation</span>
            <span aria-hidden className="text-[#F7F5F0]/40">/</span>
            <span>Flow as Expression</span>
          </div>
          <p data-hero-in className="mt-2 font-serif text-base text-[#F7F5F0]/60 md:text-lg">以色彩修行 · 讓靈魂流動</p>
          <Buttons primary={["View Gallery", "/gallery"]} secondary={["About the Artist", "/about"]} />
        </div>
        <figure data-hero-in className="hidden md:block">
          <img
            src={emitFlow2508}
            alt="Emit Flow #2508, abstract painting by John Han-Chang Lin"
            className="mx-auto max-h-[min(46svh,420px)] w-auto max-w-full object-contain shadow-[0_30px_60px_-20px_rgba(0,0,0,0.6)]"
          />
          <figcaption className="mt-4 flex justify-between font-sans text-[11px] uppercase tracking-[0.22em] text-[#F7F5F0]/60">
            <span>On the cover</span>
            <span>Emit Flow #2508 · 2025</span>
          </figcaption>
        </figure>
      </div>
    </div>
  );
}

/* Slides 2+ — painting details, cover-line layout */
function Story({
  no, eyebrow, title, body, zh, caption, primary, secondary,
}: {
  no: string; eyebrow: string; title: React.ReactNode; body: string; zh: string; caption: string;
  primary: [string, string]; secondary: [string, string];
}) {
  return (
    <div className="mx-auto flex h-full max-w-[1320px] flex-col px-6 pb-20 pt-6 md:px-12 md:pt-8" style={{ color: IVORY }}>
      <div data-hero-in className="flex items-center justify-between font-sans text-[11px] uppercase tracking-[0.28em] text-[#F7F5F0]/80">
        <span>No. {no}</span>
        <span className="hidden sm:inline">{caption}</span>
      </div>
      <div className="mt-auto max-w-[760px]">
        <p data-hero-in className="font-sans text-xs uppercase tracking-[0.28em] text-[#F7F5F0]/80">{eyebrow}</p>
        <h2 data-hero-title className="mt-4 font-serif font-light leading-[0.98] text-[clamp(40px,min(6vw,10svh),92px)]">{title}</h2>
        <p data-hero-in className="mt-5 max-w-[540px] font-sans text-base leading-relaxed text-[#F7F5F0]/90 md:text-lg">{body}</p>
        <p data-hero-in className="mt-2 font-serif text-base text-[#F7F5F0]/70">{zh}</p>
        <Buttons primary={primary} secondary={secondary} />
      </div>
    </div>
  );
}

const SLIDES: HeroSlide[] = [
  { kind: "designed", canvas: "none", reveal: "fade", textFx: "chars", content: <Cover /> },
  {
    kind: "photo", src: emitFlow1706, alt: "Detail of Emit Flow #1706, deep blue abstract painting by John Han-Chang Lin", reveal: "zoom", textFx: "lines",
    content: (
      <Story no="02" eyebrow="The Practice" caption="Detail · Emit Flow #1706 · 2017"
        title={<>Painting is a form<br />of <em>meditation.</em></>}
        body="Layered flows of pigment, shaped by gravity and time rather than by the brush."
        zh="繪畫是一種修行"
        primary={["Read His Story", "/about"]} secondary={["View Gallery", "/gallery"]} />
    ),
  },
  {
    kind: "photo", src: emitFlow2510, alt: "Detail of Emit Flow #2510, earth-toned abstract landscape by John Han-Chang Lin", reveal: "slices", textFx: "blur",
    content: (
      <Story no="03" eyebrow="Available Work" caption="Detail · Emit Flow #2510 · 2025"
        title={<>New paintings,<br /><em>2025.</em></>}
        body="Selected works from the Emit Flow series are available to collectors."
        zh="精選作品開放收藏洽詢"
        primary={["View Gallery", "/gallery"]} secondary={["Collector Inquiry", "/contact"]} />
    ),
  },
  {
    kind: "photo", src: emitFlow1302, alt: "Detail of Emit Flow #1302, crimson and gold abstract painting by John Han-Chang Lin", reveal: "circle", textFx: "words",
    content: (
      <Story no="04" eyebrow="Exhibitions" caption="Detail · Emit Flow #1302 · 2013"
        title={<>On the wall,<br /><em>in Vancouver.</em></>}
        body="Shown with the Vancouver Chinese Artists Association, CCAFV and at Empty Wall Gallery."
        zh="溫哥華展覽紀錄"
        primary={["Exhibition History", "/exhibitions"]} secondary={["Contact the Studio", "/contact"]} />
    ),
  },
];

export default function HeroSlider() {
  return (
    <div className="mt-[60px] md:mt-16">
      <HeroStage
        slides={SLIDES}
        className={`bg-[#2E3238] ${HERO_H}`}
        overlay="linear-gradient(0deg, rgba(24,26,30,0.82) 0%, rgba(24,26,30,0.45) 50%, rgba(24,26,30,0.35) 100%)"
        designedBg="radial-gradient(120% 100% at 80% 30%, #3a3f46 0%, #2a2e34 50%, #1d2024 100%)"
        accent={IVORY}
      />
    </div>
  );
}
