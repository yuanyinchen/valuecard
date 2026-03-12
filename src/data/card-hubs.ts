/**
 * Card hub loader: derives hub data from GUIDES_DIRECTORY_ISSUERS + card-hubs.yaml overrides.
 */

import { parse } from "yaml";
import { readFileSync } from "fs";
import { join, dirname } from "path";
import { fileURLToPath } from "url";

const __dirname = dirname(fileURLToPath(import.meta.url));
import {
  GUIDES_DIRECTORY_ISSUERS,
  CATEGORY_DESCRIPTIONS,
  type DirectoryGuide,
} from "./guides";

export interface CardHubOverride {
  title?: string;
  description?: string;
  related_cards?: string[];
  related_guides?: { label: string; href: string }[];
}

let overridesCache: Record<string, CardHubOverride> | null = null;

function loadOverrides(): Record<string, CardHubOverride> {
  if (overridesCache) return overridesCache;
  try {
    const path = join(__dirname, "card-hubs.yaml");
    const raw = readFileSync(path, "utf-8");
    overridesCache = parse(raw) ?? {};
  } catch {
    overridesCache = {};
  }
  return overridesCache;
}

function getGuidesByCardSlug(cardSlug: string): DirectoryGuide[] {
  for (const issuer of GUIDES_DIRECTORY_ISSUERS) {
    const card = issuer.cards.find((c) => c.slug === cardSlug);
    if (card) return card.guides;
  }
  return [];
}

export interface CardHubSection {
  title: string;
  desc: string;
  guides: { title: string; href: string; summary?: string }[];
}

export interface CardHubFeaturedGuide {
  title: string;
  summary: string;
  tag: string;
  href: string;
  featured?: boolean;
}

export interface CardHubData {
  title: string;
  description: string;
  sections: CardHubSection[];
  featuredGuides: CardHubFeaturedGuide[];
  heroTags: string[];
  totalGuides: number;
  relatedGuides: { label: string; href: string }[];
  relatedCardSlugs: string[];
}

const DEFAULT_RELATED_GUIDES = [
  { label: "How much Ultimate Rewards points are worth", href: "/guides/points-rewards?program=ultimate-rewards" },
  { label: "Best Chase transfer partners", href: "/guides/points-rewards?program=ultimate-rewards" },
  { label: "When to downgrade a Sapphire card", href: "/guides/application-approval" },
];

export function getCardHubData(
  cardSlug: string,
  cardTitleFromCollection?: string,
  comparableCards?: string[]
): CardHubData {
  const guides = getGuidesByCardSlug(cardSlug);
  const overrides = loadOverrides()[cardSlug] ?? {};

  // Group guides by category
  const byCategory = new Map<string, DirectoryGuide[]>();
  for (const g of guides) {
    const list = byCategory.get(g.category) ?? [];
    list.push(g);
    byCategory.set(g.category, list);
  }

  // Build sections (only non-empty)
  const categoryOrder = ["Overview", "Benefits", "Rewards", "Strategy", "Comparisons"];
  const sections: CardHubSection[] = [];
  for (const cat of categoryOrder) {
    const catGuides = byCategory.get(cat) ?? [];
    if (catGuides.length === 0) continue;
    sections.push({
      title: cat,
      desc: CATEGORY_DESCRIPTIONS[cat] ?? "",
      guides: catGuides.map((g) => ({ title: g.title, href: g.href, summary: g.summary })),
    });
  }

  // Essential guides: sort by weight desc, take top 3
  const featuredGuides: CardHubFeaturedGuide[] = guides
    .slice()
    .sort((a, b) => (b.weight ?? 0) - (a.weight ?? 0))
    .slice(0, 3)
    .map((g) => ({
      title: g.title,
      summary: g.summary ?? "",
      tag: g.category,
      href: g.href,
      featured: false,
    }));

  const heroTags = sections.map((s) => s.title);
  const totalGuides = sections.reduce((sum, s) => sum + s.guides.length, 0);

  const title = overrides.title ?? cardTitleFromCollection ?? cardSlug.replace(/-/g, " ");
  const description =
    overrides.description ??
    `A structured guide hub for understanding the ${title}, including benefits, points value, annual fee decisions, and comparisons.`;

  const relatedGuides =
    overrides.related_guides && overrides.related_guides.length > 0
      ? overrides.related_guides
      : DEFAULT_RELATED_GUIDES;

  const relatedCardSlugs = overrides.related_cards ?? comparableCards ?? [];

  return {
    title,
    description,
    sections,
    featuredGuides,
    heroTags,
    totalGuides,
    relatedGuides,
    relatedCardSlugs,
  };
}
