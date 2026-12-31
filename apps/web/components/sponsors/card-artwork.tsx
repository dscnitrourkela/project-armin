import Image from "next/image";

/**
 * Official Figma Kamal-Card-Back artwork (node 612:106) used on every unflipped sponsor card.
 */
export function LotusCardBack({ priority = false }: { priority?: boolean }) {
  return (
    <Image
      src="/assets/sponsors/kamal-card-back.webp"
      alt=""
      fill
      priority={priority}
      loading={priority ? undefined : "eager"}
      sizes="(min-width: 1024px) 22vw, (min-width: 640px) 36vw, 46vw"
      draggable={false}
      className="object-cover"
    />
  );
}

/**
 * Stylized folk-art lotus motif placed at the top and bottom of each revealed sponsor card.
 */
export function FolkLotusMotif({ flip = false }: { flip?: boolean }) {
  return (
    <svg
      viewBox="0 0 120 54"
      className={`h-auto w-[46%] ${flip ? "rotate-180" : ""}`}
      aria-hidden="true"
    >
      {/* Teal side leaves */}
      <path d="M60 44 C40 48, 22 44, 10 30 C28 24, 46 30, 60 44 Z" fill="#176d66" />
      <path d="M60 44 C80 48, 98 44, 110 30 C92 24, 74 30, 60 44 Z" fill="#176d66" />
      {/* Coral outer petals */}
      <path d="M60 44 C42 38, 30 26, 28 12 C44 16, 54 28, 60 44 Z" fill="#ee6640" />
      <path d="M60 44 C78 38, 90 26, 92 12 C76 16, 66 28, 60 44 Z" fill="#ee6640" />
      {/* Inner crimson petals */}
      <path d="M60 44 C48 34, 44 20, 46 8 C54 16, 58 28, 60 44 Z" fill="#d9423a" />
      <path d="M60 44 C72 34, 76 20, 74 8 C66 16, 62 28, 60 44 Z" fill="#d9423a" />
      {/* Center deep crimson hero petal */}
      <path d="M60 44 C51 30, 50 14, 60 4 C70 14, 69 30, 60 44 Z" fill="#a81b25" />
      {/* Golden base bindi */}
      <circle cx="60" cy="45" r="4.2" fill="#f3b63a" />
    </svg>
  );
}
