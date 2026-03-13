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

/** Guide entry from content collection (for real guide data) */
export interface CollectionGuideEntry {
  id: string;
  data: { title: string; description?: string; card_slug: string; category?: string };
}

function buildHubFromCollectionGuides(
  cardSlug: string,
  entries: CollectionGuideEntry[],
  overrides: CardHubOverride,
  cardTitleFromCollection?: string,
  comparableCards?: string[]
): CardHubData {
  const categoryOrder = ["Overview", "Benefits", "Rewards", "Strategy", "Comparisons", "annual-fee"];
  const byCategory = new Map<string, CollectionGuideEntry[]>();
  for (const e of entries) {
    const cat = e.data.category ?? "Overview";
    const list = byCategory.get(cat) ?? [];
    list.push(e);
    byCategory.set(cat, list);
  }

  const sections: CardHubSection[] = [];
  const seenCats = new Set<string>();
  for (const cat of categoryOrder) {
    const list = byCategory.get(cat) ?? [];
    if (list.length === 0) continue;
    seenCats.add(cat);
    const guideSlug = (id: string) => {
      const parts = id.split("/");
      return (parts[1] ?? parts[0] ?? "").replace(/\.md$/, "");
    };
    sections.push({
      title: cat,
      desc: CATEGORY_DESCRIPTIONS[cat] ?? "",
      guides: list.map((e) => ({
        title: e.data.title,
        href: `/cards/${cardSlug}/${guideSlug(e.id)}`,
        summary: e.data.description,
      })),
    });
  }
  for (const [cat, list] of byCategory) {
    if (seenCats.has(cat)) continue;
    const guideSlug = (id: string) => {
      const parts = id.split("/");
      return (parts[1] ?? parts[0] ?? "").replace(/\.md$/, "");
    };
    sections.push({
      title: cat,
      desc: CATEGORY_DESCRIPTIONS[cat] ?? "",
      guides: list.map((e) => ({
        title: e.data.title,
        href: `/cards/${cardSlug}/${guideSlug(e.id)}`,
        summary: e.data.description,
      })),
    });
  }

  const featuredGuides: CardHubFeaturedGuide[] = entries.slice(0, 3).map((e) => {
    const parts = e.id.split("/");
    const slug = (parts[1] ?? parts[0] ?? "").replace(/\.md$/, "");
    return {
      title: e.data.title,
      summary: e.data.description ?? "",
      href: `/cards/${cardSlug}/${slug}`,
    };
  });

  const totalGuides = entries.length;
  const title = overrides.title ?? cardTitleFromCollection ?? cardSlug.replace(/-/g, " ");
  const description =
    overrides.description ??
    `A structured guide hub for understanding the ${title}, including benefits, points value, annual fee decisions, and comparisons.`;

  return {
    title,
    description,
    sections,
    featuredGuides,
    totalGuides,
    relatedCardSlugs: overrides.related_cards ?? comparableCards ?? [],
  };
}

export interface CardHubSection {
  title: string;
  desc: string;
  guides: { title: string; href: string; summary?: string }[];
}

export interface CardHubFeaturedGuide {
  title: string;
  summary: string;
  href: string;
}

export interface CardHubData {
  title: string;
  description: string;
  sections: CardHubSection[];
  featuredGuides: CardHubFeaturedGuide[];
  totalGuides: number;
  relatedCardSlugs: string[];
}

export function getCardHubData(
  cardSlug: string,
  cardTitleFromCollection?: string,
  comparableCards?: string[],
  guidesFromCollection?: CollectionGuideEntry[]
): CardHubData {
  const overrides = loadOverrides()[cardSlug] ?? {};

  if (guidesFromCollection !== undefined) {
    return buildHubFromCollectionGuides(
      cardSlug,
      guidesFromCollection,
      overrides,
      cardTitleFromCollection,
      comparableCards
    );
  }

  const guides = getGuidesByCardSlug(cardSlug);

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
      href: g.href,
    }));

  const totalGuides = sections.reduce((sum, s) => sum + s.guides.length, 0);

  const title = overrides.title ?? cardTitleFromCollection ?? cardSlug.replace(/-/g, " ");
  const description =
    overrides.description ??
    `A structured guide hub for understanding the ${title}, including benefits, points value, annual fee decisions, and comparisons.`;

  const relatedCardSlugs = overrides.related_cards ?? comparableCards ?? [];

  return {
    title,
    description,
    sections,
    featuredGuides,
    totalGuides,
    relatedCardSlugs,
  };
}
