import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import { HeroIntro } from "./hero-intro";
import { ParallaxSection } from "./parallax-section";
import { materials, type WindBody } from "./wind";
import { WindField } from "./wind-field";

/** Set this to the registration route or URL when registration opens. */
const REGISTER_URL: string | null = null;
const CTA_LABEL = REGISTER_URL ? "Register Now" : "Coming Soon";

const FRAME = { width: 937, height: 462 };

type Art = {
  file: string;
  /** Intrinsic size of the PNG. */
  size: [number, number];
  /** Centre and width in the 937x462 frame, matched against the design. */
  x: number;
  y: number;
  w: number;
  rotate?: number;
  /** How far the layer follows the mouse: 0 is still, 1 is nearest the viewer. */
  depth: number;
  /** How the wind moves it. Pivots are in percent of the PNG, before any tilt. */
  wind: WindBody;
};

// Each cluster is listed back to front.
const clusters: { name: "left" | "center" | "right"; originX: number; art: Art[] }[] = [
  {
    name: "left",
    originX: 0,
    art: [
      {
        file: "moustache-man", size: [1024, 1536], x: 35.3, y: 26.3, w: 130.5, rotate: -14, depth: 0.2,
        wind: { ...materials.card, pivot: [50, 5] },
      },
      {
        file: "chakra", size: [1254, 1254], x: 31.5, y: 214.4, w: 344.5, depth: 0.3,
        wind: { motion: "spin", pivot: [50, 50], sway: 14, period: 2.5, damping: 1, flutter: 0 },
      },
      {
        file: "cool-girl", size: [1024, 1536], x: 59.1, y: 351.1, w: 330, depth: 0.55,
        wind: { ...materials.figure, pivot: [50, 100] },
      },
      {
        file: "auto", size: [1536, 1024], x: 54.2, y: 423.5, w: 224.9, rotate: -3, depth: 0.75,
        wind: { ...materials.vehicle, pivot: [50, 95] },
      },
      {
        file: "entrance", size: [1024, 1536], x: 155, y: 382.8, w: 130, rotate: -4, depth: 0.85,
        wind: { ...materials.heavy, pivot: [50, 99] },
      },
      {
        file: "mamu-kaka-chai", size: [1254, 1254], x: 85.3, y: 446.3, w: 63.5, depth: 1,
        wind: { ...materials.sign, sway: 4.5, pivot: [50, 4] },
      },
    ],
  },
  {
    name: "center",
    originX: FRAME.width / 2,
    art: [
      {
        file: "hat-girl", size: [1254, 1254], x: 291.7, y: 434.5, w: 147.7, rotate: -9, depth: 0.5,
        wind: { ...materials.sign, pivot: [50, 95] },
      },
      {
        file: "2-finger", size: [1254, 1254], x: 230.1, y: 416.5, w: 150.6, rotate: -15, depth: 0.75,
        wind: { ...materials.arm, pivot: [14, 90] },
      },
      {
        file: "truck", size: [1536, 1024], x: 387.8, y: 432.4, w: 168.2, depth: 0.65,
        wind: { ...materials.vehicle, sway: 0.9, period: 1.8, pivot: [50, 93] },
      },
      {
        file: "we-desi", size: [1983, 793], x: 347.4, y: 451.5, w: 104.7, depth: 1,
        wind: { ...materials.sign, pivot: [50, 98] },
      },
      {
        file: "music-player", size: [1254, 1254], x: 583.7, y: 411.5, w: 163.4, rotate: -4, depth: 0.45,
        wind: { ...materials.heavy, sway: 1.3, pivot: [55, 97] },
      },
      {
        file: "swagat", size: [1254, 1254], x: 463, y: 400.2, w: 169, depth: 0.8,
        wind: { ...materials.sign, sway: 1.3, period: 3, pivot: [50, 97] },
      },
      {
        file: "and-she-lived", size: [1024, 1536], x: 661.4, y: 412.1, w: 112.4, rotate: 5, depth: 0.6,
        wind: { ...materials.card, sway: 2.6, pivot: [50, 95] },
      },
      {
        file: "sanskari-nahi-krantikari", size: [1692, 930], x: 633.5, y: 417, w: 193, depth: 0.95,
        wind: { ...materials.sign, sway: 1.4, pivot: [50, 98] },
      },
    ],
  },
  {
    name: "right",
    originX: FRAME.width,
    art: [
      {
        file: "lotus", size: [1692, 930], x: 936.3, y: 9.3, w: 152.6, rotate: 27, depth: 0.2,
        wind: { motion: "swing", pivot: [50, 97], sway: 4, period: 2.8, damping: 0.15, flutter: 0.6, billow: 6 },
      },
      {
        file: "ace-woman", size: [1024, 1536], x: 953.6, y: 129.6, w: 153.3, rotate: -15, depth: 0.3,
        wind: { ...materials.card, pivot: [50, 93] },
      },
      {
        file: "cd-women", size: [1024, 1536], x: 881.5, y: 283.8, w: 258.9, depth: 0.55,
        wind: { ...materials.figure, sway: 1.2, period: 4.6, pivot: [50, 98] },
      },
      {
        file: "desi", size: [1536, 1024], x: 764.2, y: 318, w: 155, rotate: -13, depth: 0.85,
        wind: { ...materials.card, sway: 3.6, period: 1.6, pivot: [90, 40] },
      },
      {
        file: "hand-fan", size: [1536, 1024], x: 795.5, y: 416.9, w: 222.1, rotate: -17, depth: 0.9,
        wind: { ...materials.card, sway: 2.8, period: 2.2, billow: 7, pivot: [50, 93] },
      },
      {
        file: "jug", size: [1254, 1254], x: 939.1, y: 399.7, w: 148.4, rotate: 7, depth: 0.8,
        wind: { ...materials.heavy, sway: 0.7, pivot: [50, 95] },
      },
      {
        file: "hand-woman", size: [1254, 1254], x: 852.9, y: 425.2, w: 131.2, rotate: 32, depth: 0.95,
        wind: { ...materials.arm, sway: 1, pivot: [90, 12] },
      },
      {
        file: "tea", size: [1024, 1536], x: 909.3, y: 437.7, w: 56.3, rotate: -3, depth: 1,
        wind: { ...materials.heavy, sway: 0.5, pivot: [50, 96] },
      },
    ],
  },
];

/** A piece of an image that moves by itself, cut out with clip-path. */
type Part = { name: string; clip: string; wind: WindBody };

/* The steam is cut from the glass along its rim, where the lean is zero, so no seam shows. */
const TEA_CLIP = "inset(25.9% 0 0 0)";
const teaSteam: Part = {
  name: "tea-steam",
  clip: "inset(0 0 74% 0)",
  wind: { motion: "lean", pivot: [50, 26], sway: 15, period: 1.7, damping: 0.4, flutter: 1 },
};

/** Every element the wind can move, by its data-wind name. */
const windBodies: Record<string, WindBody> = {
  // One great cloth behind everything: barely there, or the scene feels seasick.
  background: { motion: "lean", pivot: [50, 100], sway: 0.2, period: 6, damping: 0.5, flutter: 0 },
  nav: { motion: "swing", pivot: [50, 0], sway: 0.6, period: 3.4, damping: 0.2, flutter: 0.2, calmInUse: true },
  cta: { motion: "swing", pivot: [50, 0], sway: 1.4, period: 3.1, damping: 0.2, flutter: 0.25, calmInUse: true },
  // Logo parts only: swinging jhumka bells, center bottom lotus, and fluttering side wing splashes.
  "title-wing-left": { motion: "swing", pivot: [90, 52.78], sway: 5.5, period: 2.3, damping: 0.16, flutter: 0.7, billow: 6 },
  "title-wing-right": { motion: "swing", pivot: [4.12, 50.68], sway: 5.5, period: 2.5, damping: 0.16, flutter: 0.7, billow: 6 },
  "title-bell-left": { ...materials.bell, sway: 11, period: 1.5, damping: 0.09, flutter: 0.5, pivot: [51.28, 0] },
  "title-bell-right": { ...materials.bell, sway: 11, period: 1.65, damping: 0.09, flutter: 0.5, pivot: [49.37, 0] },
  "title-lotus-bottom": { motion: "swing", pivot: [48.98, 0], sway: 5, period: 2, damping: 0.14, flutter: 0.45, billow: 4 },
  ...Object.fromEntries(clusters.flatMap(({ art }) => art.map(({ file, wind }) => [file, wind]))),
  [teaSteam.name]: teaSteam.wind,
};

/*
 * All art is positioned in "design pixels" of the frame. --u is the size of one
 * design pixel. Narrow screens scale each cluster separately; wide screens fit
 * the whole frame into one screen, using whichever of width or height is tighter.
 */
const heroClass = [
  "relative isolate z-40 h-svh min-h-[34rem] w-full overflow-hidden",
  "[--side-u:min(100vw/440,100svh/880)] [--center-u:min(100vw/520,100svh/900)]",
  "wide:min-h-0 wide:[--center-u:min(100vw/937,100svh/462)]",
  // The sides may grow a little more, to fill the height on 16:10 screens.
  "wide:[--side-u:min(100vw/860,100svh/462)]",
  // Hidden until the load sequence takes over, so the finished art never flashes first.
  "motion-safe:data-[intro=pending]:[&_:is([data-art],[data-hero-cta],nav,h1)]:opacity-0",
].join(" ");

const sideClusterClass =
  "z-1 bottom-[calc(var(--center-u)*100)] [--u:var(--side-u)] wide:bottom-0";

const clusterClass = {
  left: `left-0 ${sideClusterClass}`,
  center: "bottom-0 left-1/2 z-2 [--u:var(--center-u)]",
  right: `right-0 ${sideClusterClass}`,
};

/* Mouse parallax: ParallaxSection sets --px and --py, and depth sets the travel. */
const artClass =
  "absolute h-auto max-w-none [translate:calc(var(--px,0)*var(--depth)*var(--u)*18)_calc(var(--py,0)*var(--depth)*var(--u)*10)]";

/* The background drifts the opposite way, slightly enlarged to hide its edges. */
const backgroundClass =
  "scale-[1.05] object-cover [translate:calc(var(--px,0)*var(--center-u)*-7)_calc(var(--py,0)*var(--center-u)*-4)]";

// On wide screens the title stays centred at the same relative height as in the frame.
const titleClass = [
  "absolute top-[6.5rem] left-1/2 z-3 flex w-[min(86vw,58svh)] flex-col items-center gap-[clamp(0.45rem,calc(var(--center-u)*8),1rem)] [translate:-50%_0]",
  "wide:top-[calc(42%-var(--center-u)*100)] wide:left-[calc(50%-var(--center-u)*195)]",
  "wide:w-[calc(var(--center-u)*390)] wide:[translate:none]",
].join(" ");

const titleArtClass =
  "relative w-full [translate:calc(var(--px,0)*var(--center-u)*8)_calc(var(--py,0)*var(--center-u)*5)] transition-[scale,filter] duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] hover:scale-[1.03] hover:brightness-105 active:scale-[0.97] active:duration-100 motion-reduce:transition-none";

/* Authentic scalloped double-gold plaque derived from Figma node 552:22 (24-red-gold-navigation-plaque). */
const ctaWrapClass =
  "group relative mt-[clamp(0.4rem,calc(var(--center-u)*6),0.9rem)] flex w-full justify-center [translate:calc(var(--px,0)*var(--center-u)*8)_calc(var(--py,0)*var(--center-u)*5)] drop-shadow-[0_6px_16px_rgba(24,2,6,0.48)] transition-[transform,filter] duration-250 ease-[cubic-bezier(0.34,1.56,0.64,1)] hover:-translate-y-1 hover:scale-[1.05] hover:drop-shadow-[0_10px_24px_rgba(243,203,104,0.42)] active:translate-y-0.5 active:scale-[0.94] active:duration-100 motion-reduce:transition-none";

const ctaButtonClass =
  "relative flex items-center justify-center w-[54%] max-w-[18.5rem] min-w-[10.5rem] aspect-[1045/275] [container-type:inline-size] select-none";

const ctaLabelClass =
  "relative z-10 whitespace-nowrap font-serif font-bold leading-none tracking-[0.02em] text-[#5c1419] transition-transform duration-200 group-hover:scale-[1.04] group-active:scale-[0.97]";

const units = (value: number) => `calc(var(--u) * ${value.toFixed(1)})`;

const titleImage = {
  src: "/images/hero/logo-parts/title-main.svg",
  width: 949,
  height: 469,
  priority: true,
  sizes: "(min-aspect-ratio: 3/2) 44vw, 92vw",
};

const logoWindParts = [
  {
    name: "title-wing-left",
    src: "/images/hero/logo-parts/wing-left.svg",
    width: 80,
    height: 144,
    style: { left: "1.0537%", top: "39.6588%", width: "8.4299%" },
  },
  {
    name: "title-wing-right",
    src: "/images/hero/logo-parts/wing-right.svg",
    width: 97,
    height: 148,
    style: { left: "88.725%", top: "39.8721%", width: "10.2213%" },
  },
  {
    name: "title-bell-left",
    src: "/images/hero/logo-parts/bell-left.svg",
    width: 78,
    height: 79,
    style: { left: "28.0295%", top: "81.2367%", width: "8.2192%" },
  },
  {
    name: "title-lotus-bottom",
    src: "/images/hero/logo-parts/lotus-bottom.svg",
    width: 98,
    height: 57,
    style: { left: "44.6786%", top: "76.3326%", width: "10.3267%" },
  },
  {
    name: "title-bell-right",
    src: "/images/hero/logo-parts/bell-right.svg",
    width: 79,
    height: 78,
    style: { left: "63.7513%", top: "81.2367%", width: "8.3246%" },
  },
] as const;

function ArtLayer({ art, originX }: { art: Art; originX: number }) {
  const { file, size: [width, height], x, y, w, rotate, depth } = art;
  const image = {
    src: `/images/hero/${file}.png`,
    alt: "",
    width,
    height,
    loading: "eager" as const,
    sizes: `(min-aspect-ratio: 3/2) ${Math.ceil((w / FRAME.width) * 100)}vw, ${Math.ceil((w / 440) * 100)}vw`,
  };
  const layer = {
    "data-art": file,
    "data-wind": file,
    className: artClass,
    style: {
      left: units(x - w / 2 - originX),
      top: units(y - (w * height) / width / 2 - FRAME.height),
      width: units(w),
      rotate: rotate ? `${rotate}deg` : undefined,
      "--depth": depth,
    } as CSSProperties,
  };

  if (file !== "tea") return <Image {...image} {...layer} alt="" />;

  return (
    <div {...layer}>
      <Image {...image} alt="" className="h-auto w-full" style={{ clipPath: TEA_CLIP }} />
      <Image
        {...image}
        alt=""
        data-wind={teaSteam.name}
        className="absolute inset-0 h-full w-full"
        style={{ clipPath: teaSteam.clip }}
      />
    </div>
  );
}

export function HeroSection() {
  return (
    <ParallaxSection id="home" ignoreNavbar className={heroClass} data-intro="pending">
      <noscript>
        <style>{"#home [data-art], #home [data-hero-cta], #home .navbar, #home nav, #home h1 { opacity: 1 !important }"}</style>
      </noscript>
      <Image src="/images/hero/bg.png" alt="" fill priority sizes="100vw" data-wind="background" className={backgroundClass} />

      <HeroIntro />

      {clusters.map((cluster) => (
        <div key={cluster.name} aria-hidden className={`pointer-events-none absolute h-0 w-0 ${clusterClass[cluster.name]}`}>
          {cluster.art.map((art) => (
            <ArtLayer key={art.file} art={art} originX={cluster.originX} />
          ))}
        </div>
      ))}

      <div className={titleClass}>
        <h1 className="w-full">
          <div className={titleArtClass}>
            <div className="relative aspect-[949/469] w-full drop-shadow-[0_10px_22px_rgba(24,2,6,0.45)]">
              <Image
                {...titleImage}
                alt="Nitrutsav 2027 — NIT Rourkela"
                className="h-auto w-full"
              />
              {logoWindParts.map((part) => (
                <Image
                  key={part.name}
                  src={part.src}
                  alt=""
                  width={part.width}
                  height={part.height}
                  priority
                  aria-hidden="true"
                  data-wind={part.name}
                  sizes="(min-aspect-ratio: 3/2) 6vw, 12vw"
                  className="pointer-events-none absolute h-auto max-w-none"
                  style={part.style}
                />
              ))}
            </div>
          </div>
        </h1>

        <div data-hero-cta="" data-wind="cta" className={ctaWrapClass}>
          {REGISTER_URL ? (
            <Link
              href={REGISTER_URL}
              className={`${ctaButtonClass} transition-transform duration-200 hover:-translate-y-0.5 hover:brightness-105 focus-visible:outline-2 focus-visible:outline-[#f3cb68] focus-visible:outline-offset-2 motion-reduce:transition-none`}
            >
              <Image
                src="/images/hero/cta-plaque.webp"
                alt=""
                fill
                priority
                sizes="(min-aspect-ratio: 3/2) 22vw, 46vw"
                className="pointer-events-none object-contain transition-[filter] duration-200 group-hover:brightness-105"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-[9%] inset-y-[12%] z-10 overflow-hidden rounded-full motion-reduce:hidden"
              >
                <span className="block h-full w-full -translate-x-full bg-gradient-to-r from-transparent via-white/50 to-transparent transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-full" />
              </span>
              <span className={ctaLabelClass} style={{ fontSize: "10.5cqw" }}>
                {CTA_LABEL}
              </span>
            </Link>
          ) : (
            <button
              type="button"
              disabled
              aria-label="Registration coming soon"
              className={`${ctaButtonClass} cursor-default`}
            >
              <Image
                src="/images/hero/cta-plaque.webp"
                alt=""
                fill
                priority
                sizes="(min-aspect-ratio: 3/2) 22vw, 46vw"
                className="pointer-events-none object-contain transition-[filter] duration-200 group-hover:brightness-105"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-[9%] inset-y-[12%] z-10 overflow-hidden rounded-full motion-reduce:hidden"
              >
                <span className="block h-full w-full -translate-x-full bg-gradient-to-r from-transparent via-white/50 to-transparent transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-full" />
              </span>
              <span className={ctaLabelClass} style={{ fontSize: "10.5cqw" }}>
                {CTA_LABEL}
              </span>
            </button>
          )}
        </div>
      </div>

      <WindField bodies={windBodies} ignoreNavbar />
    </ParallaxSection>
  );
}
