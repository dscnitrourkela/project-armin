import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { EnvelopeShell } from "../../components/EnvelopeShell";
import { Navbar } from "../../components/Navbar";
import { materials, type WindBody } from "../../components/wind";
import { WindField } from "../../components/wind-field";

const munWindBodies: Record<string, WindBody> = {
  "mun-mandala": { motion: "spin", pivot: [50, 50], sway: 11, period: 4, damping: 1, flutter: 0 },
  "mun-corner-left": { ...materials.card, sway: 1.8, period: 3.1, pivot: [8, 8], billow: 3 },
  "mun-corner-right": { ...materials.card, sway: 1.8, period: 3.3, pivot: [92, 8], billow: 3 },
  "mun-artwork": { ...materials.sign, sway: 1.3, period: 3.4, pivot: [50, 2], calmInUse: true },
  "mun-badge": { ...materials.card, sway: 1.5, period: 2.6, pivot: [50, 0], billow: 2, calmInUse: true },
  "mun-callout": { ...materials.heavy, sway: 0.7, period: 3.2, pivot: [50, 98], calmInUse: true },
};

export const metadata: Metadata = {
  title: "MUN | NITRUTSAV 2027",
  description:
    "Model United Nations at NITRUTSAV 2027 — organised by a club in NITRUTSAV with separate registration.",
};

const munDetails = [
  { label: "Format", value: "Model United Nations" },
  { label: "Schedule", value: "Day 1 · 10:00 AM" },
  { label: "Venue", value: "Main Seminar Hall" },
  { label: "Entry", value: "Separate Registration" },
] as const;

export default function MunPage() {
  return (
    <>
      <Navbar />
      <EnvelopeShell>
        <main
          data-wind-scope=""
          className="relative flex min-h-svh flex-1 flex-col overflow-x-clip bg-[#F5E6C4] px-5 pt-28 pb-20 text-[#231815] sm:px-8 sm:pt-32 lg:px-16"
          style={{
            backgroundImage:
              "linear-gradient(180deg, rgba(245,230,196,0.92) 0%, rgba(245,227,190,0.88) 55%, rgba(245,230,196,0.96) 100%), url('/assets/about/parchment-bg.jpg')",
            backgroundSize: "100% auto",
            backgroundPosition: "top center",
          }}
        >
          {/* Decorative background flourishes */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-[40rem] overflow-hidden"
          >
            <Image
              src="/assets/footer/mandala-watermark.png"
              alt=""
              width={2000}
              height={940}
              sizes="(max-width: 900px) 92vw, 52rem"
              draggable={false}
              data-wind="mun-mandala"
              className="absolute -top-16 left-1/2 h-auto w-[min(92vw,52rem)] -translate-x-1/2 object-contain opacity-30"
            />
            <Image
              src="/assets/footer/corner-left.png"
              alt=""
              width={1430}
              height={984}
              sizes="(max-width: 600px) 6rem, (max-width: 1400px) 16vw, 14rem"
              draggable={false}
              data-wind="mun-corner-left"
              className="absolute top-0 left-0 h-auto w-[clamp(6rem,16vw,14rem)] object-contain opacity-85"
            />
            <Image
              src="/assets/footer/corner-right.png"
              alt=""
              width={1107}
              height={918}
              sizes="(max-width: 600px) 6rem, (max-width: 1400px) 16vw, 14rem"
              draggable={false}
              data-wind="mun-corner-right"
              className="absolute top-0 right-0 h-auto w-[clamp(6rem,16vw,14rem)] object-contain opacity-85"
            />
          </div>

          <section
            aria-labelledby="mun-heading"
            className="relative z-10 mx-auto my-auto grid w-full max-w-6xl items-center gap-10 md:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)] lg:gap-16"
          >
            {/* Artwork frame */}
            <div data-wind="mun-artwork" className="mx-auto w-full max-w-md md:max-w-none">
              <div className="group relative overflow-hidden rounded-[1.5rem] border-[3px] border-[#E8B23A] bg-gradient-to-br from-[#6B1522] via-[#4A0D10] to-[#2B080B] p-4 shadow-[0_12px_0_rgba(74,13,16,0.22),0_20px_45px_rgba(35,24,21,0.28)] transition-[transform,box-shadow] duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] hover:-translate-y-1.5 hover:-rotate-1 hover:shadow-[0_16px_0_rgba(74,13,16,0.24),0_28px_56px_rgba(107,21,34,0.34)] active:translate-y-0 active:scale-[0.98] active:rotate-0 active:duration-100 motion-reduce:transition-none sm:p-6">
                <div className="overflow-hidden rounded-[1rem] border border-[#E8B23A]/55 bg-[#ffbd35]">
                  <Image
                    src="/assets/events/mun-artwork.png"
                    alt="NITRUTSAV Model United Nations artwork"
                    width={640}
                    height={640}
                    priority
                    sizes="(min-width: 768px) 40vw, 90vw"
                    className="h-auto w-full object-contain transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
                  />
                </div>
              </div>
            </div>

            {/* Copy & details */}
            <div className="flex flex-col items-start">
              <span data-wind="mun-badge" className="inline-flex items-center rounded-full border border-[#E8B23A] bg-[#6B1522] px-4 py-1.5 font-label text-xs font-semibold tracking-[0.14em] text-[#F5D374] uppercase shadow-sm">
                Separate Registration Required
              </span>

              <p className="mt-5 font-display text-sm tracking-[0.18em] text-[#6B1522] uppercase">
                NITRUTSAV 2027 · Club Organised
              </p>

              <h1
                id="mun-heading"
                className="mt-1 font-display text-[clamp(3.25rem,8vw,5.75rem)] leading-[0.95] tracking-[-0.02em] text-[#231815] text-shadow-[0.35rem_0.35rem_0_#E8B23A]"
              >
                MUN
              </h1>

              <p className="mt-1 font-serif text-xl text-[#6B1522] italic sm:text-2xl">
                Model United Nations
              </p>

              <p className="mt-5 max-w-xl text-base leading-relaxed text-[#3A2821] sm:text-lg">
                MUN is an event organised by a club in NITRUTSAV, and people have
                to register separately for this. Debate, negotiate, and draft
                resolutions with delegates from across the country.
              </p>

              {/* Separate registration callout */}
              <div data-wind="mun-callout" className="mt-6 w-full max-w-xl rounded-2xl border-2 border-[#C88D2B] bg-[#FFF6E2]/90 px-5 py-4 shadow-[0_4px_14px_rgba(74,13,16,0.1)] transition-[transform,box-shadow,border-color] duration-250 ease-[cubic-bezier(0.34,1.56,0.64,1)] hover:-translate-y-0.5 hover:border-[#850B18] hover:shadow-[0_8px_20px_rgba(107,21,34,0.15)]">
                <p className="font-label text-xs font-semibold tracking-[0.14em] text-[#6B1522] uppercase">
                  Important Note
                </p>
                <p className="mt-1 text-sm leading-relaxed text-[#2B1D17] sm:text-[15px]">
                  General NITRUTSAV registration does not include MUN. Please
                  complete the dedicated MUN registration separately once the
                  club opens the form.
                </p>
              </div>

              {/* Quick facts grid */}
              <dl className="mt-6 grid w-full max-w-xl grid-cols-2 gap-3">
                {munDetails.map(({ label, value }) => (
                  <div
                    key={label}
                    className="rounded-xl border border-[#C88D2B]/65 bg-[#FFFBF0]/85 px-4 py-3 transition-[transform,box-shadow,border-color] duration-250 ease-[cubic-bezier(0.34,1.56,0.64,1)] hover:-translate-y-1 hover:border-[#850B18] hover:shadow-[0_6px_16px_rgba(107,21,34,0.14)] active:translate-y-0 active:scale-[0.98] active:duration-75"
                  >
                    <dt className="text-[11px] font-semibold tracking-[0.14em] text-[#6B1522] uppercase">
                      {label}
                    </dt>
                    <dd className="mt-0.5 font-display text-sm text-[#231815] sm:text-base">
                      {value}
                    </dd>
                  </div>
                ))}
              </dl>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <span className="inline-flex min-h-12 items-center rounded-full border-2 border-[#E8B23A] bg-gradient-to-r from-[#6B1522] to-[#4A0D10] px-6 py-2.5 font-display text-sm tracking-[0.06em] text-[#FFF5E0] shadow-[0_4px_0_#2B080B] transition-[transform,box-shadow,filter] duration-200 ease-[cubic-bezier(0.34,1.56,0.64,1)] hover:-translate-y-0.5 hover:brightness-110 hover:shadow-[0_6px_0_#2B080B,0_10px_20px_rgba(74,13,16,0.28)] active:translate-y-0.5 active:scale-95 active:shadow-[0_1px_0_#2B080B] active:duration-75 sm:text-base">
                  Separate Registration · Coming Soon
                </span>
                <Link
                  href="/events"
                  className="group/link inline-flex min-h-12 items-center gap-1.5 rounded-full border-2 border-[#6B1522] bg-[#FFF6E2] px-5 py-2.5 font-display text-sm tracking-[0.04em] text-[#6B1522] shadow-[0_3px_0_rgba(107,21,34,0.2)] transition-[transform,box-shadow,background-color,color] duration-200 ease-[cubic-bezier(0.34,1.56,0.64,1)] hover:-translate-y-0.5 hover:bg-[#6B1522] hover:text-[#FFF5E0] hover:shadow-[0_6px_0_#2B080B] active:translate-y-0.5 active:scale-95 active:shadow-[0_1px_0_#2B080B] active:duration-75 sm:text-base"
                >
                  <span>View All Events</span>
                  <span
                    aria-hidden="true"
                    className="inline-block transition-transform duration-200 group-hover/link:translate-x-1"
                  >
                    →
                  </span>
                </Link>
              </div>
            </div>
          </section>

          <WindField bodies={munWindBodies} />
        </main>
      </EnvelopeShell>
    </>
  );
}
