/**
 * Issuer hub loader: merges issuers.yaml config with GUIDES_DIRECTORY_ISSUERS.
 */

import { parse } from "yaml";
import { readFileSync } from "fs";
import { join, dirname } from "path";
import { fileURLToPath } from "url";
import { GUIDES_DIRECTORY_ISSUERS, type DirectoryIssuer } from "./guides";

const __dirname = dirname(fileURLToPath(import.meta.url));

export interface BestCardEntry {
  slug: string;
  tag?: string;
}

export interface IssuerConfigOverride {
  description?: string;
  why_choose_bullets?: string[];
  points_program_info?: {
    name: string;
    description: string;
    href: string;
  };
  comparisons?: { title: string; href: string }[];
  featured_guides?: { title: string; summary: string; href: string }[];
  best_cards?: (string | BestCardEntry)[];
}

let overridesCache: Record<string, IssuerConfigOverride> | null = null;

function loadOverrides(): Record<string, IssuerConfigOverride> {
  if (overridesCache) return overridesCache;
  try {
    const path = join(__dirname, "issuers.yaml");
    const raw = readFileSync(path, "utf-8");
    overridesCache = parse(raw) ?? {};
  } catch {
    overridesCache = {};
  }
  return overridesCache;
}

export interface IssuerHubData {
  id: string;
  name: string;
  logo: string;
  logoPath?: string;
  description: string;
  whyChooseBullets: string[];
  pointsProgramInfo: {
    name: string;
    description: string;
    href: string;
  } | null;
  comparisons: { title: string; href: string }[];
  featuredGuides: { title: string; summary: string; href: string }[];
  bestCardSlugs: string[];
  bestCardTags: Record<string, string>;
  cards: DirectoryIssuer["cards"];
  totalGuides: number;
}

const DEFAULT_WHY_CHOOSE: Record<string, string[]> = {
  chase: [
    "Strong transfer partners (Hyatt, United) for outsized point value",
    "5/24 rule makes application order matter",
    "Flexible redemption options",
  ],
};

export function getIssuerHubData(slug: string): IssuerHubData | null {
  const issuer = GUIDES_DIRECTORY_ISSUERS.find((i) => i.id === slug);
  if (!issuer) return null;

  const overrides = loadOverrides()[slug] ?? {};

  const totalGuides = issuer.cards.reduce(
    (sum, card) => sum + card.guides.length,
    0
  );

  const whyChooseBullets =
    overrides.why_choose_bullets ?? DEFAULT_WHY_CHOOSE[slug] ?? [];

  const pointsProgramInfo = overrides.points_program_info ?? null;

  const comparisons = overrides.comparisons ?? [];

  const featuredGuides = overrides.featured_guides ?? [];

  const rawBest =
    overrides.best_cards ??
    issuer.cards.map((c) => c.slug).slice(0, 3);
  const bestCardSlugs = rawBest.map((x) =>
    typeof x === "string" ? x : x.slug
  );
  const bestCardTags: Record<string, string> = {};
  rawBest.forEach((x) => {
    if (typeof x === "object" && x.tag) bestCardTags[x.slug] = x.tag;
  });

  const description =
    overrides.description ??
    `${issuer.name} credit cards with ${issuer.cards.length} cards and ${totalGuides} guides.`;

  return {
    id: issuer.id,
    name: issuer.name,
    logo: issuer.logo,
    logoPath: issuer.logoPath,
    description,
    whyChooseBullets,
    pointsProgramInfo,
    comparisons,
    featuredGuides,
    bestCardSlugs,
    bestCardTags,
    cards: issuer.cards,
    totalGuides,
  };
}

export function getAllIssuerSlugs(): string[] {
  return GUIDES_DIRECTORY_ISSUERS.map((i) => i.id);
}
