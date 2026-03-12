/**
 * Guides IA data model and mock data.
 * Designed for topic/intent-first navigation, with issuer/card as secondary.
 */

export type GuideType =
  | "card_guide"
  | "points_guide"
  | "application_guide"
  | "compare_guide"
  | "roundup_guide";

export type PointsProgram =
  | "ultimate-rewards"
  | "membership-rewards"
  | "thankyou-rewards"
  | "cash-back";

export interface GuideMeta {
  id: string;
  title: string;
  description?: string;
  href: string;
  guide_type: GuideType;
  issuer?: string;
  card_slug?: string;
  points_program?: PointsProgram;
  topics?: string[];
}

export interface GuideCategory {
  id: string;
  title: string;
  description: string;
  href: string;
  examplePills?: string[];
  featured?: boolean;
}

export interface PointsProgramHub {
  id: PointsProgram;
  name: string;
  issuer?: string;
  groups: {
    id: string;
    label: string;
    guides: GuideMeta[];
  }[];
}

// Featured guides for /guides homepage (direct article links, practical)
export interface FeaturedCardGuide {
  title: string;
  summary: string;
  card: string;
  href: string;
}

export interface FeaturedPointsGuide {
  title: string;
  summary: string;
  tag: string;
  href: string;
}

export const FEATURED_CARD_GUIDES_HOME: FeaturedCardGuide[] = [
  {
    title: "Is Chase Sapphire Preferred worth the annual fee?",
    summary: "A practical breakdown of the $95 fee, hotel credit, and whether the card still makes sense in 2026.",
    card: "Chase Sapphire Preferred",
    href: "/cards/chase-sapphire-preferred/annual-fee-worth-it",
  },
  {
    title: "Chase Sapphire Preferred benefits explained",
    summary: "A simple guide to the card's credits, transfer partners, protections, and where the real value comes from.",
    card: "Chase Sapphire Preferred",
    href: "/cards/chase-sapphire-preferred/benefits-explained",
  },
  {
    title: "Is Venture X worth it?",
    summary: "A realistic look at travel credits, lounge access, and who gets enough value to justify the fee.",
    card: "Capital One Venture X",
    href: "/cards/capital-one-venture-x",
  },
  {
    title: "Amex Gold benefits explained",
    summary: "Dining credits, rewards structure, and what actually matters in daily use.",
    card: "Amex Gold",
    href: "/cards/amex-gold",
  },
  {
    title: "How to use Bilt points well",
    summary: "Transfer partners, rent rewards, and where Bilt points can become surprisingly valuable.",
    card: "Bilt Mastercard",
    href: "/cards/bilt-mastercard",
  },
  {
    title: "Chase Sapphire Reserve benefits explained",
    summary: "Lounge access, travel protections, annual credits, and what matters most for frequent travelers.",
    card: "Chase Sapphire Reserve",
    href: "/cards/chase-sapphire-reserve/benefits-explained",
  },
  {
    title: "Is Amex Platinum worth it?",
    summary: "A practical guide to credits, lounge access, and whether the annual fee makes sense for your usage.",
    card: "Amex Platinum",
    href: "/cards/amex-platinum",
  },
  {
    title: "Freedom Unlimited benefits explained",
    summary: "How the earning structure works, where it fits best, and when it beats a travel card.",
    card: "Chase Freedom Unlimited",
    href: "/cards/chase-freedom-unlimited",
  },
  {
    title: "Is Sapphire Reserve worth the annual fee?",
    summary: "A direct look at whether the premium fee is justified once you account for credits and travel habits.",
    card: "Chase Sapphire Reserve",
    href: "/cards/chase-sapphire-reserve/annual-fee-worth-it",
  },
  {
    title: "Amex Gold annual fee value",
    summary: "A decision-focused guide to whether the Gold card's credits and rewards justify the fee.",
    card: "Amex Gold",
    href: "/cards/amex-gold",
  },
];

export const FEATURED_POINTS_GUIDES_HOME: FeaturedPointsGuide[] = [
  {
    title: "How much Ultimate Rewards points are worth",
    summary: "Cash back, portal bookings, transfer partners, and where Chase points can create the most value.",
    tag: "Points Value",
    href: "/guides/points-rewards?program=ultimate-rewards",
  },
  {
    title: "Best Chase transfer partners",
    summary: "Which partners are worth learning, and which ones matter most for practical redemption value.",
    tag: "Transfer Guide",
    href: "/guides/points-rewards?program=ultimate-rewards",
  },
  {
    title: "Portal vs transfer partner redemptions",
    summary: "When simplicity wins, when outsized value exists, and how to think about the tradeoff.",
    tag: "Strategy",
    href: "/guides/points-rewards?program=ultimate-rewards",
  },
  {
    title: "Cash back vs points: which is better?",
    summary: "A practical guide for users deciding between simple value and more complex upside.",
    tag: "Basics",
    href: "/guides/points-rewards",
  },
];

// Guide metadata for directory + card hub (group by category)
export interface DirectoryGuide {
  title: string;
  href: string;
  category: string;
  summary?: string;
  weight: number; // higher = more essential, used for Essential guides selection (top 3)
}

// Guides consolidated directory (issuer-first)
export interface DirectoryCard {
  name: string;
  slug: string;
  href: string;
  guides: DirectoryGuide[];
}

// Category descriptions for card hub sections (fixed per category)
export const CATEGORY_DESCRIPTIONS: Record<string, string> = {
  Overview: "The most important starting-point guides for understanding this card quickly.",
  Benefits: "Credits, protections, travel perks, and what matters most in real-world use.",
  Rewards: "How the earning structure works and how to get better value from the points.",
  Strategy: "Practical decision-making guides around holding, downgrading, or pairing the card.",
  Comparisons: "Head-to-head guides for users deciding between this card and obvious alternatives.",
};

export interface DirectoryIssuer {
  id: string;
  name: string;
  logo: string;
  logoPath?: string; // /issuer-logos/{id}-logo.png
  cards: DirectoryCard[];
}

export interface DirectoryTopic {
  id: string;
  title: string;
  desc: string;
  links: { title: string; href: string }[];
}

export const GUIDES_DIRECTORY_ISSUERS: DirectoryIssuer[] = [
  {
    id: "chase",
    name: "Chase",
    logo: "CH",
    logoPath: "/issuer-logos/chase-logo.png",
    cards: [
      {
        name: "Chase Sapphire Preferred",
        slug: "chase-sapphire-preferred",
        href: "/cards/chase-sapphire-preferred",
        guides: [
          { title: "Is Sapphire Preferred worth the annual fee?", href: "/cards/chase-sapphire-preferred/annual-fee-worth-it", category: "Overview", summary: "A practical breakdown of the $95 fee, hotel credit, and whether the card still makes sense in 2026.", weight: 100 },
          { title: "Sapphire Preferred benefits explained", href: "/cards/chase-sapphire-preferred/benefits-explained", category: "Benefits", summary: "A simple guide to credits, transfer partners, protections, and where the real value comes from.", weight: 90 },
          { title: "How to use Sapphire Preferred points well", href: "/cards/chase-sapphire-preferred/best-points-use", category: "Rewards", summary: "Best redemption paths, transfer partner basics, and where the biggest upside usually comes from.", weight: 85 },
          { title: "Sapphire Preferred annual fee value", href: "/cards/chase-sapphire-preferred/annual-fee-worth-it", category: "Overview", weight: 70 },
          { title: "Sapphire Preferred review summary", href: "/cards/chase-sapphire-preferred", category: "Overview", weight: 60 },
          { title: "Sapphire Preferred vs Sapphire Reserve", href: "/cards/compare/chase-sapphire-preferred-vs-chase-sapphire-reserve", category: "Comparisons", weight: 50 },
          { title: "Sapphire Preferred vs Freedom Unlimited", href: "/cards/compare/chase-sapphire-preferred-vs-chase-freedom-unlimited", category: "Comparisons", weight: 40 },
        ],
      },
      {
        name: "Chase Sapphire Reserve",
        slug: "chase-sapphire-reserve",
        href: "/cards/chase-sapphire-reserve",
        guides: [
          { title: "Is Sapphire Reserve worth the annual fee?", href: "/cards/chase-sapphire-reserve/annual-fee-worth-it", category: "Overview", weight: 100 },
          { title: "Sapphire Reserve benefits explained", href: "/cards/chase-sapphire-reserve/benefits-explained", category: "Benefits", weight: 90 },
          { title: "How to maximize Sapphire Reserve points", href: "/cards/chase-sapphire-reserve", category: "Rewards", weight: 80 },
          { title: "Sapphire Reserve annual fee value", href: "/cards/chase-sapphire-reserve/annual-fee-worth-it", category: "Overview", weight: 70 },
          { title: "Sapphire Reserve review summary", href: "/cards/chase-sapphire-reserve", category: "Overview", weight: 60 },
        ],
      },
      {
        name: "Chase Freedom Unlimited",
        slug: "chase-freedom-unlimited",
        href: "/cards/chase-freedom-unlimited",
        guides: [
          { title: "Freedom Unlimited benefits explained", href: "/cards/chase-freedom-unlimited", category: "Benefits", weight: 90 },
          { title: "Freedom Unlimited rewards guide", href: "/cards/chase-freedom-unlimited", category: "Rewards", weight: 85 },
          { title: "Freedom Unlimited review summary", href: "/cards/chase-freedom-unlimited", category: "Overview", weight: 70 },
          { title: "Who should choose Freedom Unlimited?", href: "/cards/chase-freedom-unlimited", category: "Overview", weight: 60 },
          { title: "Freedom Unlimited annual fee value", href: "/cards/chase-freedom-unlimited", category: "Overview", weight: 50 },
        ],
      },
    ],
  },
  {
    id: "amex",
    name: "American Express",
    logo: "AX",
    logoPath: "/issuer-logos/amex-logo.png",
    cards: [
      {
        name: "Amex Gold",
        slug: "amex-gold",
        href: "/cards/amex-gold",
        guides: [
          { title: "Amex Gold benefits explained", href: "/cards/amex-gold", category: "Benefits", weight: 90 },
          { title: "Is Amex Gold worth the annual fee?", href: "/cards/amex-gold", category: "Overview", weight: 95 },
          { title: "Amex Gold rewards guide", href: "/cards/amex-gold", category: "Rewards", weight: 80 },
          { title: "Amex Gold annual fee value", href: "/cards/amex-gold", category: "Overview", weight: 70 },
          { title: "Amex Gold review summary", href: "/cards/amex-gold", category: "Overview", weight: 60 },
        ],
      },
      {
        name: "Amex Platinum",
        slug: "amex-platinum",
        href: "/cards/amex-platinum",
        guides: [
          { title: "Amex Platinum benefits explained", href: "/cards/amex-platinum", category: "Benefits", weight: 90 },
          { title: "Is Amex Platinum worth the annual fee?", href: "/cards/amex-platinum", category: "Overview", weight: 95 },
          { title: "Amex Platinum lounge access guide", href: "/cards/amex-platinum", category: "Benefits", weight: 85 },
          { title: "Amex Platinum annual fee value", href: "/cards/amex-platinum", category: "Overview", weight: 70 },
          { title: "Amex Platinum review summary", href: "/cards/amex-platinum", category: "Overview", weight: 60 },
        ],
      },
    ],
  },
  {
    id: "capital-one",
    name: "Capital One",
    logo: "C1",
    logoPath: "/issuer-logos/capital-one-logo.png",
    cards: [
      {
        name: "Capital One Venture X",
        slug: "capital-one-venture-x",
        href: "/cards/capital-one-venture-x",
        guides: [
          { title: "Is Venture X worth it?", href: "/cards/capital-one-venture-x", category: "Overview", weight: 100 },
          { title: "Venture X benefits explained", href: "/cards/capital-one-venture-x", category: "Benefits", weight: 90 },
          { title: "How to use Venture X miles", href: "/cards/capital-one-venture-x", category: "Rewards", weight: 85 },
          { title: "Venture X annual fee value", href: "/cards/capital-one-venture-x", category: "Overview", weight: 70 },
          { title: "Venture X review summary", href: "/cards/capital-one-venture-x", category: "Overview", weight: 60 },
        ],
      },
      {
        name: "Capital One Venture",
        slug: "capital-one-venture",
        href: "/cards/capital-one-venture",
        guides: [
          { title: "Capital One Venture benefits explained", href: "/cards/capital-one-venture", category: "Benefits", weight: 90 },
          { title: "Capital One Venture rewards guide", href: "/cards/capital-one-venture", category: "Rewards", weight: 85 },
          { title: "Capital One Venture annual fee value", href: "/cards/capital-one-venture", category: "Overview", weight: 70 },
          { title: "Capital One Venture review summary", href: "/cards/capital-one-venture", category: "Overview", weight: 60 },
          { title: "Who should choose Venture?", href: "/cards/capital-one-venture", category: "Overview", weight: 50 },
        ],
      },
    ],
  },
  {
    id: "citi",
    name: "Citi",
    logo: "CI",
    logoPath: "/issuer-logos/citi-logo.png",
    cards: [
      {
        name: "Citi Strata Premier",
        slug: "citi-strata-premier",
        href: "/cards/citi-strata-premier",
        guides: [
          { title: "Is Citi Strata Premier worth it?", href: "/cards/citi-strata-premier", category: "Overview", weight: 95 },
          { title: "Citi Strata Premier benefits explained", href: "/cards/citi-strata-premier", category: "Benefits", weight: 90 },
          { title: "Citi Strata Premier rewards guide", href: "/cards/citi-strata-premier", category: "Rewards", weight: 80 },
          { title: "Citi Strata Premier annual fee value", href: "/cards/citi-strata-premier", category: "Overview", weight: 70 },
          { title: "Citi Strata Premier review summary", href: "/cards/citi-strata-premier", category: "Overview", weight: 60 },
        ],
      },
    ],
  },
  {
    id: "bilt",
    name: "Bilt",
    logo: "BI",
    logoPath: "/issuer-logos/bilt-logo.png",
    cards: [
      {
        name: "Bilt Mastercard",
        slug: "bilt-mastercard",
        href: "/cards/bilt-mastercard",
        guides: [
          { title: "Bilt Mastercard benefits explained", href: "/cards/bilt-mastercard", category: "Benefits", weight: 90 },
          { title: "How to use Bilt points well", href: "/cards/bilt-mastercard", category: "Rewards", weight: 95 },
          { title: "Bilt Mastercard rewards guide", href: "/cards/bilt-mastercard", category: "Rewards", weight: 80 },
          { title: "Is Bilt worth using for rent?", href: "/cards/bilt-mastercard", category: "Overview", weight: 85 },
          { title: "Bilt Mastercard review summary", href: "/cards/bilt-mastercard", category: "Overview", weight: 60 },
        ],
      },
    ],
  },
];

export const GUIDES_DIRECTORY_TOPICS: DirectoryTopic[] = [
  {
    id: "points",
    title: "Points & Rewards",
    desc: "Core guides for understanding point value, transfer partners, and redemption strategy.",
    links: [
      { title: "How much Ultimate Rewards points are worth", href: "/guides/points-rewards?program=ultimate-rewards" },
      { title: "Best Chase transfer partners", href: "/guides/points-rewards?program=ultimate-rewards" },
      { title: "Portal vs transfer partner redemptions", href: "/guides/points-rewards?program=ultimate-rewards" },
      { title: "Cash back vs points: which is better?", href: "/guides/points-rewards" },
    ],
  },
  {
    id: "best-cards",
    title: "Best Credit Card Guides",
    desc: "Discovery-oriented guides for users choosing where to start or narrowing their shortlist.",
    links: [
      { title: "Best beginner travel credit cards", href: "/best-credit-cards/travel" },
      { title: "Best no annual fee credit cards", href: "/best-credit-cards/travel" },
      { title: "Best dining rewards cards", href: "/best-credit-cards/travel" },
      { title: "Best airport lounge cards", href: "/best-credit-cards/travel" },
    ],
  },
  {
    id: "compare",
    title: "Card Comparison Guides",
    desc: "Head-to-head comparisons for users deciding between two specific cards.",
    links: [
      { title: "Sapphire Preferred vs Sapphire Reserve", href: "/cards/compare/chase-sapphire-preferred-vs-chase-sapphire-reserve" },
      { title: "Amex Gold vs Sapphire Preferred", href: "/cards" },
      { title: "Venture X vs Sapphire Reserve", href: "/cards" },
      { title: "Freedom Unlimited vs Sapphire Preferred", href: "/cards/compare/chase-sapphire-preferred-vs-chase-freedom-unlimited" },
    ],
  },
  {
    id: "application",
    title: "Application Strategy Guides",
    desc: "Supporting guides for approval timing, application order, and sign-up bonus strategy.",
    links: [
      { title: "How Chase 5/24 works", href: "/guides/application-approval" },
      { title: "Best order to apply for Chase cards", href: "/guides/application-approval" },
      { title: "When to downgrade a credit card", href: "/guides/application-approval" },
      { title: "How to maximize welcome bonuses", href: "/guides/application-approval" },
    ],
  },
];

// Top-level guide categories (intent-based)
export const GUIDE_CATEGORIES: GuideCategory[] = [
  {
    id: "card-guides",
    title: "Card Guides",
    description: "Deep-dive guides for specific cards—how to apply, maximize value, and use benefits.",
    href: "/guides",
    examplePills: ["Sapphire Preferred", "Amex Gold", "Freedom Unlimited"],
  },
  {
    id: "points-rewards",
    title: "Points & Rewards",
    description: "Understand points programs, transfer partners, and redemption strategies.",
    href: "/guides/points-rewards",
    examplePills: ["Ultimate Rewards", "Membership Rewards", "Transfer partners"],
    featured: true,
  },
  {
    id: "application-approval",
    title: "Application & Approval",
    description: "5/24 rule, approval tips, credit score requirements, and issuer-specific rules.",
    href: "/guides/application-approval",
    examplePills: ["Chase 5/24", "Approval odds", "Credit score"],
  },
  {
    id: "compare-choose",
    title: "Compare & Choose",
    description: "Side-by-side comparisons to help you pick the right card for your goals.",
    href: "/guides/compare",
    examplePills: ["Sapphire Preferred vs Reserve", "Travel cards", "Cash back"],
  },
  {
    id: "best-cards",
    title: "Best Cards",
    description: "Curated roundups for travel, dining, cash back, and specific use cases.",
    href: "/best-credit-cards/travel",
    examplePills: ["Travel", "Dining", "Cash back"],
  },
];

// Points programs for the hub
export const POINTS_PROGRAMS: { id: PointsProgram; name: string; issuer?: string }[] = [
  { id: "ultimate-rewards", name: "Ultimate Rewards", issuer: "Chase" },
  { id: "membership-rewards", name: "Membership Rewards", issuer: "Amex" },
  { id: "thankyou-rewards", name: "ThankYou Rewards", issuer: "Citi" },
  { id: "cash-back", name: "Cash Back Basics", issuer: undefined },
];

// Mock guides for Points & Rewards hub (Ultimate Rewards)
export const ULTIMATE_REWARDS_GUIDES: PointsProgramHub = {
  id: "ultimate-rewards",
  name: "Ultimate Rewards",
  issuer: "Chase",
  groups: [
    {
      id: "value-basics",
      label: "Value & Basics",
      guides: [
        {
          id: "ur-value",
          title: "How Much Are Chase Points Worth?",
          description: "Understand point valuation across cash back, portal, and transfer redemptions.",
          href: "/guides/points-rewards/ultimate-rewards/value",
          guide_type: "points_guide",
          points_program: "ultimate-rewards",
        },
        {
          id: "ur-earning",
          title: "Best Ways to Earn Ultimate Rewards",
          description: "Maximize earning with the right card combination and spending strategy.",
          href: "/guides/points-rewards/ultimate-rewards/earning",
          guide_type: "points_guide",
          points_program: "ultimate-rewards",
        },
      ],
    },
    {
      id: "transfer-partners",
      label: "Transfer Partners",
      guides: [
        {
          id: "ur-hyatt",
          title: "Hyatt Transfer Guide",
          description: "How to get 2¢+ value from Chase points via Hyatt transfers.",
          href: "/guides/points-rewards/ultimate-rewards/hyatt",
          guide_type: "points_guide",
          points_program: "ultimate-rewards",
        },
        {
          id: "ur-united",
          title: "United Airlines Transfer Guide",
          description: "Booking award flights with Chase-to-United transfers.",
          href: "/guides/points-rewards/ultimate-rewards/united",
          guide_type: "points_guide",
          points_program: "ultimate-rewards",
        },
      ],
    },
    {
      id: "redemption-strategy",
      label: "Redemption Strategy",
      guides: [
        {
          id: "ur-portal-vs-transfer",
          title: "Portal vs. Transfer: When to Use Each",
          description: "Decide between Chase Travel portal and transfer partners for your next trip.",
          href: "/guides/points-rewards/ultimate-rewards/portal-vs-transfer",
          guide_type: "points_guide",
          points_program: "ultimate-rewards",
        },
      ],
    },
    {
      id: "cards-that-earn",
      label: "Cards That Earn These Points",
      guides: [
        {
          id: "ur-cards",
          title: "Chase Cards That Earn Ultimate Rewards",
          description: "Sapphire, Freedom, and Ink cards—how they work together.",
          href: "/guides/points-rewards/ultimate-rewards/cards",
          guide_type: "points_guide",
          points_program: "ultimate-rewards",
        },
      ],
    },
  ],
};

// Mock for other programs (simplified)
export const MEMBERSHIP_REWARDS_GUIDES: PointsProgramHub = {
  id: "membership-rewards",
  name: "Membership Rewards",
  issuer: "Amex",
  groups: [
    {
      id: "value-basics",
      label: "Value & Basics",
      guides: [
        {
          id: "mr-value",
          title: "Amex Points Valuation Guide",
          description: "Understanding Membership Rewards value and best redemption options.",
          href: "/guides/points-rewards/membership-rewards/value",
          guide_type: "points_guide",
          points_program: "membership-rewards",
        },
      ],
    },
    {
      id: "transfer-partners",
      label: "Transfer Partners",
      guides: [
        {
          id: "mr-transfers",
          title: "Amex Transfer Partners Overview",
          description: "Airlines and hotels that partner with Membership Rewards.",
          href: "/guides/points-rewards/membership-rewards/transfers",
          guide_type: "points_guide",
          points_program: "membership-rewards",
        },
      ],
    },
    { id: "redemption-strategy", label: "Redemption Strategy", guides: [] },
    { id: "cards-that-earn", label: "Cards That Earn These Points", guides: [] },
  ],
};

export const POINTS_HUBS: Record<PointsProgram, PointsProgramHub> = {
  "ultimate-rewards": ULTIMATE_REWARDS_GUIDES,
  "membership-rewards": MEMBERSHIP_REWARDS_GUIDES,
  "thankyou-rewards": {
    id: "thankyou-rewards",
    name: "ThankYou Rewards",
    issuer: "Citi",
    groups: [
      { id: "value-basics", label: "Value & Basics", guides: [] },
      { id: "transfer-partners", label: "Transfer Partners", guides: [] },
      { id: "redemption-strategy", label: "Redemption Strategy", guides: [] },
      { id: "cards-that-earn", label: "Cards That Earn These Points", guides: [] },
    ],
  },
  "cash-back": {
    id: "cash-back",
    name: "Cash Back Basics",
    issuer: undefined,
    groups: [
      { id: "value-basics", label: "Value & Basics", guides: [] },
      { id: "cards-that-earn", label: "Best Cash Back Cards", guides: [] },
    ],
  },
};

