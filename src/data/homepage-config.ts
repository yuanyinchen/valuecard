/**
 * Homepage static configuration.
 * Centralize here for easy batch updates and A/B testing.
 */

export interface StartingPoint {
  title: string;
  href?: string;
}

export interface FeaturedGuide {
  title: string;
  description: string;
  href: string;
}

export interface TrustPoint {
  title: string;
  mobileLabel: string;
  description: string;
  icon: "compare" | "edit" | "guide";
}

export const startingPoints: StartingPoint[] = [
  { title: "Best Credit Cards for Travel", href: "/best-credit-cards/travel" },
  { title: "Best Credit Cards for Dining" },
  { title: "Best Credit Cards for Grocery" },
  { title: "Best No Annual Fee Credit Cards" },
];

export const featuredGuides: FeaturedGuide[] = [
  {
    title: "How credit card rewards work",
    description:
      "Understand points, transfer partners, and redemption strategies.",
    href: "/guides/points-rewards",
  },
  {
    title: "When annual fees are worth paying",
    description:
      "A practical breakdown of when premium fees justify the cost.",
    href: "/cards/chase-sapphire-preferred/annual-fee-worth-it",
  },
  {
    title: "How to choose the right credit card",
    description:
      "Side-by-side comparisons to help you pick the right card for your goals.",
    href: "/guides/compare",
  },
];

export const trustPoints: TrustPoint[] = [
  {
    title: "Structured comparisons",
    mobileLabel: "Structured card comparisons",
    description:
      "See fees, rewards, perks, and trade-offs in a clearer, more consistent format.",
    icon: "compare",
  },
  {
    title: "Editorial picks",
    mobileLabel: "Independent editorial picks",
    description:
      "Best-card pages focus on fit and practical value, not just whichever card sounds biggest.",
    icon: "edit",
  },
  {
    title: "Practical knowledge",
    mobileLabel: "Practical rewards guides",
    description:
      "Guides break down rewards, transfer partners, redemptions, and card strategy in a more structured, practical way.",
    icon: "guide",
  },
];
