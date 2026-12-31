"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import type { ReactNode } from "react";
import { EnvelopeShell } from "../EnvelopeShell";
import { Navbar } from "../Navbar";
import { materials, type WindBody } from "../wind";
import { WindField } from "../wind-field";

const faqWindBodies: Record<string, WindBody> = {
  "faqs-mandala": { motion: "spin", pivot: [50, 50], sway: 10, period: 4, damping: 1, flutter: 0 },
  "faqs-corner-left": { ...materials.card, sway: 1.8, period: 3.1, pivot: [8, 8], billow: 3 },
  "faqs-corner-right": { ...materials.card, sway: 1.8, period: 3.3, pivot: [92, 8], billow: 3 },
  "faqs-ribbon": { ...materials.sign, sway: 1.3, period: 3.0, pivot: [50, 0], calmInUse: true },
  "faqs-badge": { ...materials.card, sway: 2.0, period: 2.5, pivot: [50, 8], billow: 2, calmInUse: true },
  "faqs-lotus-top": { ...materials.sign, sway: 1.1, period: 3.5, pivot: [50, 50] },
  "faqs-lotus-bottom": { ...materials.sign, sway: 1.1, period: 3.6, pivot: [50, 50] },
  "faqs-contact-card": { ...materials.sign, sway: 1.0, period: 3.4, pivot: [50, 0], calmInUse: true },
  "faqs-cta-mandala": { motion: "spin", pivot: [50, 50], sway: 9, period: 4, damping: 1, flutter: 0 },
};

const categories = ["All", "General", "Registration", "Stay & Travel", "Contact"] as const;
type Category = (typeof categories)[number];
type Panel = "About" | "Events" | "Sponsors" | "Register";

const events = ["Breakbeats", "Footloose", "Fashionista", "Open Mic"];
const ticker =
  "✦ NITRUTSAV 2027 ✦ NIT ROURKELA ✦ INDIAN MAXIMALISM ✦ BREAKBEATS ✦ FOOTLOOSE ✦ FASHIONISTA ✦ OPEN MIC ";
const about =
  "The annual cultural fest of NIT Rourkela, organised by the students of the Student Activity Centre.";
const maps =
  "https://www.google.com/maps/search/?api=1&query=National+Institute+of+Technology+Rourkela";

const faqs: { category: Exclude<Category, "All">; question: string; answer: string }[] = [
  {
    category: "General",
    question: "What is NITRUTSAV?",
    answer:
      "NITRUTSAV is the annual cultural fest of NIT Rourkela, run by the students of the Student Activity Centre. This year celebrates Indian Maximalism — tradition meeting trend with extra masala. [Add the dates.]",
  },
  {
    category: "General",
    question: "Which events are happening?",
    answer:
      "The fest features Breakbeats, Footloose, Fashionista, and Open Mic, along with more flagship competitions and stage showcases.",
  },
  {
    category: "General",
    question: "Who can participate?",
    answer:
      "Check the eligibility and team-size rules for each event before signing up. Final event rules aren’t listed in this preview.",
  },
  {
    category: "Registration",
    question: "How do I register?",
    answer:
      "Registration is one form. Choose the events you want to enter when the official form opens.",
  },
  {
    category: "Registration",
    question: "Is there a registration fee?",
    answer:
      "Registration fees aren’t listed here yet. Check the official registration form for any fees before signing up.",
  },
  {
    category: "Registration",
    question: "Can I take part in more than one event?",
    answer:
      "Yes. Choose multiple events in the same form, and check the final schedule so your events don’t overlap.",
  },
  {
    category: "Stay & Travel",
    question: "Where is the fest held and how do I reach it?",
    answer:
      "The fest is held at NIT Rourkela, Rourkela, Odisha 769008. From Rourkela railway station, you can take local transport to campus.",
  },
  {
    category: "Stay & Travel",
    question: "Will accommodation be provided?",
    answer:
      "Accommodation details haven’t been announced here. Confirm availability with the organisers before booking your travel.",
  },
  {
    category: "Contact",
    question: "Who do I contact for help?",
    answer:
      "Contact the NITRUTSAV organising team. The coordinator’s details in the contact card are placeholders until the organisers publish them.",
  },
];

const gutters = "px-5 sm:px-8 lg:px-[4.5rem]";

function Action({
  children,
  onClick,
  tone = "gold",
}: {
  children: ReactNode;
  onClick: () => void;
  tone?: "gold" | "wine";
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`inline-flex min-h-11 items-center justify-center rounded-full border-2 px-[1.85rem] py-[0.72rem] font-display text-[max(14px,1.08rem)] leading-normal tracking-[0.04em] transition-[transform,box-shadow,background-color,border-color] duration-200 ease-[cubic-bezier(0.34,1.56,0.64,1)] hover:-translate-y-0.5 hover:scale-[1.03] active:translate-y-0.5 active:scale-[0.94] active:duration-75 ${
        tone === "wine"
          ? "border-[#E8B23A] bg-gradient-to-b from-[#9E1624] via-[#6B1522] to-[#4A0D10] text-[#FFF5E0] shadow-[0_4px_0_#3A090C,0_8px_18px_rgba(74,13,16,0.28)] hover:shadow-[0_6px_0_#3A090C,0_10px_22px_rgba(74,13,16,0.34)]"
          : "border-[#850B18] bg-gradient-to-b from-[#F5D374] via-[#E8B23A] to-[#C88D2B] text-[#231815] shadow-[0_4px_0_#6B1522,0_8px_18px_rgba(107,21,34,0.22)] hover:shadow-[0_6px_0_#6B1522,0_10px_22px_rgba(107,21,34,0.28)]"
      }`}
    >
      {children}
    </button>
  );
}

function FaqItem({
  index,
  open,
  toggle,
  openPanel,
}: {
  index: number;
  open: boolean;
  toggle: () => void;
  openPanel: (panel: Panel) => void;
}) {
  const faq = faqs[index];
  if (!faq) return null;
  const { question, answer, category } = faq;

  return (
    <article
      className={`relative rounded-[1.15rem] border-2 transition-[background-color,border-color,box-shadow,transform] duration-250 ease-out ${
        open
          ? "border-[#850B18] bg-gradient-to-br from-[#FBF0D1] via-[#F9E3A6] to-[#F5E6C4] shadow-[0_5px_0_#6B1522,0_12px_26px_rgba(74,13,16,0.2)] outline-1 outline-offset-[-6px] outline-[#C88D2B]/55"
          : "border-[#C88D2B]/80 bg-[#FFF6E2]/95 shadow-[0_4px_0_rgba(107,21,34,0.22),0_6px_16px_rgba(74,13,16,0.08)] hover:-translate-y-0.5 hover:border-[#850B18]/80 hover:bg-[#FFF8E8]"
      }`}
    >
      <h3>
        <button
          type="button"
          id={`question-${index}`}
          aria-expanded={open}
          aria-controls={`answer-${index}`}
          onClick={toggle}
          className="group/q flex min-h-11 w-full items-center gap-[0.95rem] rounded-[1rem] px-[1.35rem] py-[1rem] text-left font-display text-[1.28rem] leading-[1.28] text-[#231815] transition-transform duration-150 active:scale-[0.985] sm:px-[1.6rem] sm:py-[1.2rem] sm:text-[1.42rem]"
        >
          <span
            aria-hidden="true"
            className={`grid size-9 shrink-0 place-items-center rounded-full border font-label text-[0.82rem] font-bold tracking-[0.06em] transition-colors duration-200 ${
              open
                ? "border-[#F2CC6B] bg-[#6B1522] text-[#FFF5E0]"
                : "border-[#C88D2B] bg-[#F5E6C4] text-[#850B18]"
            }`}
          >
            {String(index + 1).padStart(2, "0")}
          </span>
          <span className="flex-1">
            <span className="block">{question}</span>
            <span className="mt-0.5 block font-label text-[0.72rem] font-semibold tracking-[0.14em] text-[#850B18]/75 uppercase">
              {category}
            </span>
          </span>
          <span
            aria-hidden="true"
            className={`grid size-[2.35rem] shrink-0 place-items-center rounded-full border-2 font-body text-[1.45rem] leading-none transition-[transform,background-color,color] duration-250 ease-[cubic-bezier(0.34,1.56,0.64,1)] group-hover/q:scale-110 ${
              open
                ? "rotate-180 border-[#F2CC6B] bg-[#6B1522] text-[#F5D374]"
                : "border-[#C88D2B] bg-[#4A0D10] text-[#FFF5E0]"
            }`}
          >
            {open ? "–" : "+"}
          </span>
        </button>
      </h3>
      <div
        id={`answer-${index}`}
        aria-labelledby={`question-${index}`}
        role="region"
        aria-hidden={!open}
        inert={!open}
        className={`grid transition-[grid-template-rows,opacity,visibility] duration-250 ease-out ${
          open ? "visible grid-rows-[1fr] opacity-100" : "invisible grid-rows-[0fr] opacity-0"
        }`}
      >
        <div className="overflow-hidden">
          <div className="mx-[1.35rem] border-t border-[#C88D2B]/45 pt-3 pb-[1.4rem] text-[max(14px,1.06rem)] leading-[1.68] text-[#2B1D17] sm:mx-[1.6rem] sm:pl-[3.2rem]">
            <p className="max-w-[42rem]">{answer}</p>
            <div className="mt-1">
              {index === 1 && (
                <Link
                  href="/events"
                  className="inline-flex min-h-10 items-center font-label text-[0.95rem] font-semibold text-[#850B18] underline decoration-[#C88D2B] decoration-2 underline-offset-4 hover:text-[#4A0D10]"
                >
                  Explore all events →
                </Link>
              )}
              {index === 3 && (
                <button
                  type="button"
                  onClick={() => openPanel("Register")}
                  className="min-h-10 font-label text-[0.95rem] font-semibold text-[#850B18] underline decoration-[#C88D2B] decoration-2 underline-offset-4 hover:text-[#4A0D10]"
                >
                  Preview registration →
                </button>
              )}
              {index === 6 && (
                <a
                  href={maps}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-10 items-center font-label text-[0.95rem] font-semibold text-[#850B18] underline decoration-[#C88D2B] decoration-2 underline-offset-4 hover:text-[#4A0D10]"
                >
                  Get directions →
                </a>
              )}
              {index === 8 && (
                <a
                  href="#contact"
                  className="inline-flex min-h-10 items-center font-label text-[0.95rem] font-semibold text-[#850B18] underline decoration-[#C88D2B] decoration-2 underline-offset-4 hover:text-[#4A0D10]"
                >
                  Go to contact card →
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}

export default function FaqsClient() {
  const [category, setCategory] = useState<Category>("All");
  const [expanded, setExpanded] = useState<number | null>(0);
  const [panel, setPanel] = useState<Panel | null>(null);
  const [selected, setSelected] = useState<string[]>([]);
  const dialog = useRef<HTMLDialogElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (panel && dialog.current && !dialog.current.open) dialog.current.showModal();
    if (panel) closeButton.current?.focus();
  }, [panel]);

  const visible = faqs
    .map((item, index) => ({ ...item, index }))
    .filter((item) => category === "All" || item.category === category);

  return (
    <>
      <Navbar />
      <EnvelopeShell>
        <div
          id="top"
          data-wind-scope=""
          className="relative min-h-dvh overflow-x-clip bg-[#F5E6C4] font-body text-[#231815]"
      style={{
        backgroundImage:
          "linear-gradient(180deg, rgba(245,230,196,0.92) 0%, rgba(245,227,190,0.88) 55%, rgba(245,230,196,0.96) 100%), url('/assets/about/parchment-bg.jpg')",
        backgroundSize: "100% auto",
        backgroundPosition: "top center",
      }}
    >
      {/* Decorative Mughal Corner Flourishes & Mandala Watermark */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[44rem] overflow-hidden"
      >
        <Image
          src="/assets/footer/mandala-watermark.png"
          alt=""
          width={2000}
          height={940}
          sizes="(max-width: 900px) 92vw, 52rem"
          draggable={false}
          data-wind="faqs-mandala"
          className="absolute left-1/2 -top-16 w-[min(92vw,52rem)] -translate-x-1/2 object-contain opacity-35"
        />
        <Image
          src="/assets/footer/corner-left.png"
          alt=""
          width={1430}
          height={984}
          sizes="(max-width: 600px) 7.5rem, (max-width: 1440px) 20vw, 18rem"
          draggable={false}
          data-wind="faqs-corner-left"
          className="absolute left-0 top-0 w-[clamp(7.5rem,20vw,18rem)] object-contain opacity-90"
        />
        <Image
          src="/assets/footer/corner-right.png"
          alt=""
          width={1107}
          height={918}
          sizes="(max-width: 600px) 6.5rem, (max-width: 1440px) 17vw, 15rem"
          draggable={false}
          data-wind="faqs-corner-right"
          className="absolute right-0 top-0 w-[clamp(6.5rem,17vw,15rem)] object-contain opacity-90"
        />
      </div>

      {/* Ornate Royal Maroon & Gold Marquee Strip */}
      <div className="relative mt-[4.5rem] overflow-hidden border-y-2 border-[#E8B23A] bg-gradient-to-r from-[#4A0D10] via-[#6B1522] to-[#4A0D10] py-[0.58rem] font-display text-[1.12rem] leading-normal tracking-[0.1em] text-[#F5D374] shadow-[0_4px_14px_rgba(74,13,16,0.22)] sm:mt-[6rem]">
        <div className="flex w-max gap-4 whitespace-nowrap">
          <span>{ticker}</span>
          <span aria-hidden="true">{ticker}</span>
          <span aria-hidden="true">{ticker}</span>
        </div>
      </div>

      <main className="relative">
        {/* Hero Header */}
        <header className={`relative pt-[3.6rem] pb-[2.6rem] ${gutters}`}>
          <div className="mx-auto max-w-6xl">
            <p className="inline-flex items-center gap-2 font-label text-[0.88rem] font-semibold tracking-[0.22em] text-[#850B18] uppercase">
              <span aria-hidden="true" className="text-[#C88D2B]">
                ❖
              </span>
              NIT Rourkela’s · 2027
              <span aria-hidden="true" className="text-[#C88D2B]">
                ❖
              </span>
            </p>

            <div className="mt-2 flex flex-wrap items-end gap-x-6 gap-y-4">
              <h1
                className="font-display text-[clamp(72px,14vw,9.75rem)] leading-[0.92] tracking-[-2px] text-[#6B1522]"
                style={{
                  textShadow: "0.3rem 0.3rem 0 #E8B23A, 0.52rem 0.52rem 0 rgba(74,13,16,0.18)",
                }}
              >
                FAQs
              </h1>

              {/* Ornate Crimson & Gold Ribbon Banner */}
              <div data-wind="faqs-ribbon" className="relative mb-2 inline-flex -rotate-2 items-center justify-center border-2 border-[#E8B23A] bg-gradient-to-b from-[#A81424] via-[#850B18] to-[#5E0812] px-7 py-2.5 text-[#FFF5E0] shadow-[0_6px_16px_rgba(74,13,16,0.28)] outline-1 outline-offset-[-5px] outline-[#F2CC6B]/70 [clip-path:polygon(0_50%,0.9rem_0,calc(100%-0.9rem)_0,100%_50%,calc(100%-0.9rem)_100%,0.9rem_100%)]">
                <span
                  lang="hi"
                  className="font-display text-[clamp(1.65rem,4vw,2.5rem)] leading-tight tracking-wide"
                >
                  सवाल-जवाब
                </span>
              </div>
            </div>

            <p className="mt-[1.4rem] max-w-[38rem] text-[max(15px,1.18rem)] leading-[1.6] text-[#2B1D17]">
              Everything you need before you land in Rourkela — served with a little extra masala.
              Can’t find your answer? Reach out to the organising team below.
            </p>

            <div className="mt-[1.7rem] flex flex-wrap items-center gap-[0.9rem]">
              <Link
                href="/events"
                className="inline-flex min-h-11 items-center justify-center rounded-full border-2 border-[#E8B23A] bg-gradient-to-b from-[#9E1624] via-[#6B1522] to-[#4A0D10] px-[1.85rem] py-[0.72rem] font-display text-[max(14px,1.08rem)] leading-normal tracking-[0.04em] text-[#FFF5E0] shadow-[0_4px_0_#3A090C,0_8px_18px_rgba(74,13,16,0.28)] transition-[transform,box-shadow] duration-200 ease-[cubic-bezier(0.34,1.56,0.64,1)] hover:-translate-y-0.5 hover:scale-[1.03] hover:shadow-[0_6px_0_#3A090C,0_10px_22px_rgba(74,13,16,0.34)] active:translate-y-0.5 active:scale-[0.94] active:duration-75"
              >
                Explore events
              </Link>
              <Action onClick={() => setPanel("Register")}>Register now</Action>
            </div>

            {/* Tilted Ornamental Badge */}
            <a
              href="#contact"
              data-wind="faqs-badge"
              aria-label="पूछो! Go to contact information"
              className="absolute top-[3.4rem] right-6 hidden min-h-11 rotate-6 items-center rounded-2xl border-2 border-[#850B18] bg-gradient-to-b from-[#F9DE8A] via-[#E8B23A] to-[#C88D2B] px-[1.4rem] py-[0.55rem] font-display text-[1.9rem] leading-normal text-[#4A0D10] shadow-[0_5px_0_#6B1522,0_12px_22px_rgba(74,13,16,0.22)] outline-1 outline-offset-[-5px] outline-[#FFF5E0]/65 transition-transform duration-200 ease-[cubic-bezier(0.34,1.56,0.64,1)] hover:scale-108 hover:rotate-2 active:scale-95 active:rotate-0 active:duration-75 sm:inline-flex lg:top-[5.2rem] lg:right-[7.5rem] lg:text-[2.25rem]"
            >
              <span lang="hi">पूछो!</span>
            </a>

            <Image
              src="/assets/footer/lotus-divider.png"
              alt=""
              width={1999}
              height={617}
              sizes="(max-width: 480px) 62vw, 18rem"
              aria-hidden="true"
              draggable={false}
              data-wind="faqs-lotus-top"
              className="mt-8 h-auto w-[min(18rem,62%)] object-contain opacity-90"
            />
          </div>
        </header>

        {/* FAQs Body */}
        <section
          id="faqs"
          aria-label="Frequently asked questions"
          className={`scroll-mt-28 pb-[5.5rem] ${gutters}`}
        >
          <div className="mx-auto max-w-6xl">
            {/* Category Filter Pills */}
            <div
              role="group"
              aria-label="Filter questions by category"
              className="mb-[2.25rem] flex flex-wrap gap-[0.7rem]"
            >
              {categories.map((item) => {
                const active = category === item;
                return (
                  <button
                    key={item}
                    type="button"
                    aria-pressed={active}
                    onClick={() => {
                      if (category === item) return;
                      setCategory(item);
                      setExpanded(
                        item === "All" ? 0 : faqs.findIndex((faq) => faq.category === item),
                      );
                    }}
                    className={`min-h-11 rounded-full border-2 px-[1.3rem] py-[0.55rem] text-center font-label text-[max(14px,0.98rem)] leading-normal font-semibold tracking-[0.03em] transition-[transform,background-color,border-color,color,box-shadow] duration-200 ease-[cubic-bezier(0.34,1.56,0.64,1)] hover:scale-[1.03] active:scale-[0.93] active:duration-75 ${
                      active
                        ? "border-[#E8B23A] bg-gradient-to-b from-[#850B18] to-[#4A0D10] text-[#FFF5E0] shadow-[0_3px_0_#3A090C]"
                        : "border-[#C88D2B] bg-[#FFF6E2]/90 text-[#4A0D10] hover:-translate-y-0.5 hover:border-[#850B18] hover:bg-[#F9DF9B]"
                    }`}
                  >
                    {item}
                  </button>
                );
              })}
            </div>

            <p role="status" className="sr-only">
              {visible.length} {visible.length === 1 ? "question" : "questions"} shown
            </p>

            <div className="grid items-start gap-9 md:grid-cols-[minmax(15rem,20.5rem)_minmax(0,1fr)] md:gap-[3rem]">
              {/* Royal Maroon Contact Card */}
              <aside
                id="contact"
                tabIndex={-1}
                data-wind="faqs-contact-card"
                aria-labelledby="contact-title"
                className="relative order-2 w-full max-w-[20.5rem] scroll-mt-28 -rotate-1 overflow-hidden rounded-[1.35rem] border-2 border-[#E8B23A] bg-gradient-to-b from-[#7E1220] via-[#5E0E17] to-[#3E090E] p-[1.85rem] text-[#FBF4E5] shadow-[0_7px_0_#2D0609,0_16px_30px_rgba(74,13,16,0.28)] outline-1 outline-offset-[-8px] outline-[#F2CC6B]/55 transition-[transform,box-shadow] duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] hover:-translate-y-1 hover:rotate-0 hover:shadow-[0_11px_0_#2D0609,0_22px_38px_rgba(74,13,16,0.34)] md:order-0"
              >
                <Image
                  src="/assets/footer/mandala-watermark.png"
                  alt=""
                  width={2000}
                  height={940}
                  sizes="12rem"
                  aria-hidden="true"
                  draggable={false}
                  className="pointer-events-none absolute -right-14 -bottom-14 w-48 object-contain opacity-20"
                />
                <div className="relative z-10">
                  <p className="font-label text-[0.75rem] font-semibold tracking-[0.2em] text-[#F5D374] uppercase">
                    ✦ Help Desk ✦
                  </p>
                  <h2
                    id="contact-title"
                    lang="hi"
                    className="mt-1 font-display text-[3.4rem] leading-none text-[#FFF5E0]"
                    style={{ textShadow: "0 2px 0 rgba(232,178,58,0.45)" }}
                  >
                    सवाल?
                  </h2>
                  <p className="mt-[0.85rem] text-[max(14px,1.04rem)] leading-[1.55] text-[#F5E6C4]/95">
                    Still stuck? Reach the NITRUTSAV organising team directly.
                  </p>
                  <div className="my-4 h-px w-full bg-gradient-to-r from-[#E8B23A]/80 via-[#F5D374]/40 to-transparent" />
                  <p className="font-label text-[max(14px,1rem)] leading-[1.7] font-semibold text-[#F5D374]">
                    Aditya Tarafdar
                    <span className="block text-[0.82em] font-normal text-[#F5E6C4]/85">
                      Joint General Convenor
                    </span>
                    <a href="tel:+918260908977" className="hover:underline">
                      +91 8260-908977
                    </a>
                    <span className="mt-2.5 block">Ayushman Pradhan</span>
                    <span className="block text-[0.82em] font-normal text-[#F5E6C4]/85">
                      Convenor
                    </span>
                    <a href="tel:+918093212193" className="hover:underline">
                      +91 8093-212193
                    </a>
                    <span className="mt-2.5 block text-[0.9em] text-[#F5E6C4]/85">
                      [email@nitrkl.ac.in]
                    </span>
                  </p>
                </div>
              </aside>

              {/* Accordion Column */}
              <div className="flex min-w-0 flex-col gap-[1.15rem]">
                {visible.map(({ index }) => (
                  <FaqItem
                    key={index}
                    index={index}
                    open={expanded === index}
                    toggle={() => setExpanded(expanded === index ? null : index)}
                    openPanel={setPanel}
                  />
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Royal Bottom CTA Banner */}
        <section className={`relative pb-6 ${gutters}`}>
          <div className="relative mx-auto flex max-w-6xl flex-col items-center gap-[0.9rem] overflow-hidden rounded-[1.75rem] border-2 border-[#E8B23A] bg-gradient-to-b from-[#6B1522] via-[#540D14] to-[#3B080D] px-6 py-[3.8rem] text-center text-[#FFF5E0] shadow-[0_8px_28px_rgba(74,13,16,0.28)] outline-1 outline-offset-[-10px] outline-[#F2CC6B]/45 sm:px-12 sm:py-[4.4rem]">
            <Image
              src="/assets/footer/mandala-watermark.png"
              alt=""
              width={2000}
              height={940}
              sizes="(max-width: 640px) 90vw, 34rem"
              aria-hidden="true"
              draggable={false}
              data-wind="faqs-cta-mandala"
              className="pointer-events-none absolute top-1/2 left-1/2 w-[min(90%,34rem)] -translate-x-1/2 -translate-y-1/2 object-contain opacity-18"
            />
            <div className="relative z-10 flex flex-col items-center gap-[0.85rem]">
              <p className="font-label text-[0.82rem] font-semibold tracking-[0.22em] text-[#F5D374] uppercase">
                ❖ Join The Celebration ❖
              </p>
              <h2 className="max-w-3xl font-display text-[clamp(28px,4.2vw,3.4rem)] leading-tight text-[#FFF5E0]">
                Can’t pick just one? Sign up for all of them.
              </h2>
              <p className="max-w-xl pb-2 text-[max(14px,1.1rem)] leading-[1.55] text-[#F5E6C4]/90">
                Registration is one form. Choose your favourite events and come for the feeling.
              </p>
              <Action onClick={() => setPanel("Register")}>Register now</Action>
              <Image
                src="/assets/footer/lotus-divider.png"
                alt=""
                width={1999}
                height={617}
                sizes="(max-width: 480px) 60vw, 14rem"
                aria-hidden="true"
                draggable={false}
                data-wind="faqs-lotus-bottom"
                className="mt-2 h-auto w-[min(14rem,60%)] object-contain opacity-90"
              />
            </div>
          </div>
        </section>
      </main>
          <WindField bodies={faqWindBodies} />
        </div>
      </EnvelopeShell>

      {/* Preview Dialog */}
      <dialog
        ref={dialog}
        aria-labelledby="panel-title"
        onClose={() => setPanel(null)}
        onClick={(event) => {
          if (event.target === event.currentTarget) event.currentTarget.close();
        }}
        className="m-auto max-h-[85dvh] w-[min(34rem,calc(100%_-_2rem))] overflow-y-auto rounded-[1.35rem] border-2 border-[#E8B23A] bg-[#FFF6E2] p-0 text-base text-[#231815] shadow-[0_10px_0_#6B1522,0_20px_45px_rgba(35,24,21,0.38)] backdrop:bg-[#2B080B]/70"
      >
        <div className="p-6 sm:p-7">
          <div className="mb-4 flex items-center justify-between gap-4 border-b border-[#C88D2B]/45 pb-3">
            <h2 id="panel-title" className="font-display text-3xl text-[#6B1522]">
              {panel === "Register" ? "Registration preview" : panel}
            </h2>
            <button
              ref={closeButton}
              type="button"
              onClick={() => dialog.current?.close()}
              aria-label="Close dialog"
              className="grid size-10 shrink-0 place-items-center rounded-full border border-[#E8B23A] bg-[#6B1522] text-2xl text-[#FFF5E0] transition-[transform,background-color] duration-200 ease-[cubic-bezier(0.34,1.56,0.64,1)] hover:scale-110 hover:rotate-90 hover:bg-[#4A0D10] active:scale-90 active:duration-75"
            >
              ×
            </button>
          </div>
          {panel === "About" && (
            <>
              <p className="text-[16px] leading-relaxed text-[#2B1D17]">{about}</p>
              <a
                href="https://www.nitrkl.ac.in/"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-flex min-h-11 items-center text-[16px] font-semibold text-[#850B18] underline decoration-[#C88D2B]"
              >
                Visit NIT Rourkela →
              </a>
            </>
          )}
          {panel === "Sponsors" && (
            <p className="text-[16px] text-[#2B1D17]">
              Sponsor details haven’t been announced in this preview.
            </p>
          )}
          {panel === "Events" && (
            <>
              <ul className="mb-5 grid gap-2.5 sm:grid-cols-2">
                {events.map((event) => (
                  <li
                    key={event}
                    className="rounded-xl border border-[#C88D2B] bg-[#F5E6C4]/70 px-4 py-3 font-display text-[16px] text-[#4A0D10]"
                  >
                    {event}
                  </li>
                ))}
              </ul>
              <Action onClick={() => setPanel("Register")}>Register now</Action>
            </>
          )}
          {panel === "Register" && (
            <>
              <p className="text-[16px] text-[#2B1D17]">
                Choose the events you’re interested in. Your choices stay in this preview session;
                nothing is submitted.
              </p>
              <fieldset className="my-4 grid gap-2.5 sm:grid-cols-2">
                <legend className="mb-2 font-label text-[16px] font-semibold text-[#6B1522]">
                  Choose events
                </legend>
                {events.map((event) => (
                  <label
                    key={event}
                    className="flex min-h-11 items-center gap-3 rounded-xl border border-[#C88D2B] bg-[#FFFBF0] px-3 text-[16px] text-[#231815] transition-[transform,border-color,background-color,box-shadow] duration-180 ease-[cubic-bezier(0.34,1.56,0.64,1)] hover:-translate-y-0.5 hover:border-[#850B18] hover:shadow-[0_4px_10px_rgba(107,21,34,0.12)] active:scale-[0.96] active:duration-75 has-checked:border-[#850B18] has-checked:bg-[#F9DF9B]"
                  >
                    <input
                      type="checkbox"
                      className="size-5 accent-[#6B1522]"
                      checked={selected.includes(event)}
                      onChange={(change) =>
                        setSelected((previous) =>
                          change.target.checked
                            ? [...previous, event]
                            : previous.filter((item) => item !== event),
                        )
                      }
                    />
                    {event}
                  </label>
                ))}
              </fieldset>
              <p role="status" className="mb-4 text-[15px] font-semibold text-[#6B1522]">
                {selected.length} {selected.length === 1 ? "event" : "events"} selected
              </p>
              <Action onClick={() => dialog.current?.close()}>Done</Action>
            </>
          )}
        </div>
      </dialog>
    </>
  );
}
