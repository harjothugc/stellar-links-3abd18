export type StellarLink = {
  id: string;
  href: string;
  emoji: string;
  title: string;
  subtitle: string;
};

export const stellarLinks: StellarLink[] = [
  {
    id: "site",
    href: "https://stellarlinks.example/site",
    emoji: "🪐",
    title: "Stellar Site",
    subtitle: "Your flagship page (one clean URL).",
  },
  {
    id: "docs",
    href: "https://stellarlinks.example/docs",
    emoji: "📡",
    title: "Project Docs",
    subtitle: "How it works, in plain terms.",
  },
  {
    id: "book",
    href: "https://stellarlinks.example/book",
    emoji: "🧭",
    title: "Start Here",
    subtitle: "The fastest path to context.",
  },
  {
    id: "updates",
    href: "https://stellarlinks.example/updates",
    emoji: "✨",
    title: "Updates",
    subtitle: "Neon-fresh releases & notes.",
  },
  {
    id: "portfolio",
    href: "https://stellarlinks.example/portfolio",
    emoji: "🧪",
    title: "Work & Proof",
    subtitle: "Case studies, demos, and receipts.",
  },
  {
    id: "contact",
    href: "https://stellarlinks.example/contact",
    emoji: "🚀",
    title: "Contact",
    subtitle: "Pitch, collab, or say hi.",
  },
];