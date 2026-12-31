export type SponsorItem = {
  name: string;
  subtitle?: string;
  role?: string;
  size?: "lg" | "md" | "sm";
};

export type SponsorTier = {
  id: string;
  title: string;
  columns: 1 | 4 | 5;
  /** Scroll distance multiplier relative to viewport height for the flip animation. */
  scrollVh: number;
  items: SponsorItem[];
};

export const SPONSOR_TIERS: SponsorTier[] = [
  {
    id: "title",
    title: "Title Sponsor",
    columns: 1,
    scrollVh: 165,
    items: [{ name: "Gaylords Group", size: "lg" }],
  },
  {
    id: "gold",
    title: "Gold Sponsors",
    columns: 4,
    scrollVh: 210,
    items: [
      { name: "HPCL", size: "md" },
      { name: "OHPC Ltd", size: "sm" },
      { name: "Hotel Neelam", size: "sm" },
      {
        name: "OCAC",
        subtitle: "Odisha Computer Application Centre",
        size: "md",
      },
    ],
  },
  {
    id: "partners",
    title: "Our Partners",
    columns: 5,
    scrollVh: 230,
    items: [
      { name: "SBI", role: "Transaction partner", size: "md" },
      { name: "GAIL", role: "Energy partner", size: "md" },
      { name: "Rourkela Shines", role: "Media partner", size: "sm" },
      { name: "EaseMyTrip", role: "Travel partner", size: "sm" },
      { name: "Odisha Shines", role: "Media partner", size: "sm" },
    ],
  },
];
