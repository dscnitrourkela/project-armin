import Image from "next/image";
import { materials, type WindBody } from "../wind";
import { WindField } from "../wind-field";

const contactsWindBodies: Record<string, WindBody> = {
  "contacts-mandala": { motion: "spin", pivot: [50, 50], sway: 10, period: 4, damping: 1, flutter: 0 },
  "contacts-lotus": { ...materials.sign, sway: 1.4, period: 3.4, pivot: [50, 50] },
  "aditya-tarafdar": { ...materials.sign, sway: 1.1, period: 3.2, pivot: [50, 0], calmInUse: true },
  "ayushman-pradhan": { ...materials.sign, sway: 1.1, period: 3.5, pivot: [50, 0], calmInUse: true },
};

export type ContactPerson = {
  id: string;
  name: string;
  role: string;
  phone: string;
  /** Optional path under /public (e.g. "/assets/about/contact-1.jpg"). */
  photo?: string;
};

const CONTACTS: ContactPerson[] = [
  {
    id: "aditya-tarafdar",
    name: "Aditya Tarafdar",
    role: "Joint General Convenor",
    phone: "+91 8260-908977",
  },
  {
    id: "ayushman-pradhan",
    name: "Ayushman Pradhan",
    role: "Convenor",
    phone: "+91 8093-212193",
  },
];

function AvatarPlaceholder() {
  return (
    <svg
      viewBox="0 0 120 120"
      className="h-full w-full text-[#F5D374]"
      fill="none"
      aria-hidden="true"
    >
      <rect width="120" height="120" fill="#4A0D10" />
      <circle cx="60" cy="46" r="20" fill="currentColor" opacity="0.88" />
      <path
        d="M22 108c4-22 20-34 38-34s34 12 38 34"
        fill="currentColor"
        opacity="0.88"
      />
    </svg>
  );
}

function PhoneIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="size-4 shrink-0 transition-transform duration-250 ease-[cubic-bezier(0.34,1.56,0.64,1)] group-hover/phone:-rotate-12 group-hover/phone:scale-115 group-active/phone:rotate-0 group-active/phone:scale-95"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.8 19.8 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.12.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.9.34 1.85.58 2.81.7A2 2 0 0 1 22 16.92Z" />
    </svg>
  );
}

export function AboutContacts() {
  return (
    <section
      id="about-contact"
      aria-labelledby="about-contact-heading"
      className="relative w-full overflow-hidden bg-[#F5E6C4] px-5 pt-10 pb-20 text-[#231815] sm:px-8 sm:pt-14 sm:pb-24 lg:px-16"
      style={{
        backgroundImage:
          "linear-gradient(180deg, #f9d5a0 0%, #f8ddb1 16%, #f6e1b9 48%, #f5e6c4 100%)",
      }}
    >
      {/* Soft top edge fade so the ornate border of About Us melts seamlessly into Contact Details */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-16"
        style={{
          backgroundImage:
            "linear-gradient(180deg, rgba(253,214,159,0.72) 0%, rgba(253,214,159,0) 100%)",
        }}
      />

      {/* Soft warm glow + subtle mandala accent */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            "radial-gradient(ellipse 75% 65% at 50% 48%, rgba(255,244,220,0.45) 0%, rgba(245,230,196,0) 72%)",
        }}
      />
      <Image
        src="/assets/footer/mandala-watermark.png"
        alt=""
        width={2000}
        height={940}
        sizes="(max-width: 820px) 90vw, 46rem"
        draggable={false}
        aria-hidden="true"
        data-wind="contacts-mandala"
        className="pointer-events-none absolute top-1/2 left-1/2 h-auto w-[min(90vw,46rem)] -translate-x-1/2 -translate-y-1/2 object-contain opacity-18 mix-blend-multiply"
      />

      <div className="relative z-10 mx-auto flex w-full max-w-4xl flex-col items-center">
        <Image
          src="/assets/footer/lotus-divider.png"
          alt=""
          width={1999}
          height={617}
          sizes="(max-width: 420px) 62vw, 16rem"
          draggable={false}
          aria-hidden="true"
          data-wind="contacts-lotus"
          className="mb-6 h-auto w-[min(16rem,62%)] object-contain opacity-90"
        />

        <p className="font-display text-xs tracking-[0.2em] text-[#6B1522] uppercase sm:text-sm">
          Reach Out To Us
        </p>
        <h2
          id="about-contact-heading"
          className="mt-1.5 text-center font-display text-[clamp(2rem,5vw,3.25rem)] leading-[1.05] text-[#231815]"
        >
          Contact Details
        </h2>
        <p className="mt-2.5 max-w-lg text-center text-sm leading-relaxed text-[#4A352D] sm:text-base">
          Have questions about NITRUTSAV 2027? Get in touch with our organising
          team directly.
        </p>

        <div className="mt-10 grid w-full grid-cols-1 gap-6 sm:grid-cols-2 sm:gap-8">
          {CONTACTS.map((person) => {
            const telHref = `tel:${person.phone.replace(/[^\d+]/g, "")}`;
            return (
              <article
                key={person.id}
                data-wind={person.id}
                className="group relative flex flex-col items-center rounded-[1.5rem] border-[2.5px] border-[#E8B23A] bg-gradient-to-b from-[#FFF9EC] to-[#F6E6C6] px-6 py-8 text-center shadow-[0_8px_0_rgba(107,21,34,0.16),0_18px_36px_rgba(35,24,21,0.14)] transition-[transform,box-shadow,border-color] duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] hover:-translate-y-1.5 hover:border-[#6B1522] hover:shadow-[0_12px_0_rgba(107,21,34,0.2),0_24px_44px_rgba(107,21,34,0.22)] active:translate-y-0 active:scale-[0.985] active:duration-100 motion-reduce:transition-none motion-reduce:hover:transform-none"
              >
                {/* Ornate inner hairline frame */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-2.5 rounded-[1.05rem] border border-[#C88D2B]/45 transition-colors duration-300 group-hover:border-[#E8B23A]"
                />

                {/* Circular portrait frame */}
                <div className="relative z-10 size-28 overflow-hidden rounded-full border-[3px] border-[#6B1522] bg-[#4A0D10] p-1 shadow-[0_6px_16px_rgba(74,13,16,0.28)] transition-transform duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] group-hover:scale-105 group-hover:shadow-[0_10px_22px_rgba(107,21,34,0.34)] sm:size-32">
                  <div className="h-full w-full overflow-hidden rounded-full border-2 border-[#E8B23A]/85">
                    {person.photo ? (
                      <Image
                        src={person.photo}
                        alt={person.name}
                        width={256}
                        height={256}
                        sizes="(min-width: 640px) 128px, 112px"
                        className="h-full w-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-108"
                      />
                    ) : (
                      <AvatarPlaceholder />
                    )}
                  </div>
                </div>

                <h3 className="relative z-10 mt-5 font-display text-xl text-[#4A0D10] transition-colors duration-200 group-hover:text-[#6B1522] sm:text-2xl">
                  {person.name}
                </h3>
                <p className="relative z-10 mt-0.5 text-xs font-semibold tracking-[0.12em] text-[#850B18] uppercase sm:text-sm">
                  {person.role}
                </p>

                <a
                  href={telHref}
                  className="group/phone relative z-10 mt-5 inline-flex min-h-11 items-center gap-2 overflow-hidden rounded-full border-2 border-[#E8B23A] bg-gradient-to-r from-[#6B1522] to-[#4A0D10] px-5 py-2 text-sm font-semibold tracking-[0.04em] text-[#FFF5E0] shadow-[0_3px_0_#2B080B] transition-[transform,box-shadow,color] duration-200 ease-[cubic-bezier(0.34,1.56,0.64,1)] hover:-translate-y-0.5 hover:scale-[1.04] hover:text-[#FFD56A] hover:shadow-[0_6px_0_#2B080B,0_10px_18px_rgba(74,13,16,0.28)] focus-visible:outline-2 focus-visible:outline-[#6B1522] active:translate-y-0.5 active:scale-95 active:shadow-[0_1px_0_#2B080B] active:duration-75 motion-reduce:transition-none sm:text-[15px]"
                >
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-600 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/phone:translate-x-full motion-reduce:hidden"
                  />
                  <PhoneIcon />
                  <span className="relative">{person.phone}</span>
                </a>
              </article>
            );
          })}
        </div>
      </div>

      <WindField bodies={contactsWindBodies} />
    </section>
  );
}
