/**
 * Homepage data loader.
 * Fetches collections, maps slugs, assembles featured cards.
 * Keeps index.astro as a pure presentation layer.
 */

import { getCollection } from "astro:content";
import { slugFromEntry } from "./card-list-utils";
import {
  startingPoints,
  featuredGuides,
  trustPoints,
} from "./homepage-config";

export type { StartingPoint, FeaturedGuide, TrustPoint } from "./homepage-config";

const formatAnnualFeeShort = (fee?: number): string => {
  if (fee == null) return "Fee not listed";
  if (fee === 0) return "$0";
  return `$${fee}`;
};

export interface FeaturedCardItem {
  card: import("astro:content").CollectionEntry<"cards">;
  slug: string;
  label: string;
  kicker: string;
  description: string;
  highlights: string[];
  cta: string;
  annualFee: string;
}

export interface HomepageData {
  featuredCards: FeaturedCardItem[];
  startingPoints: typeof startingPoints;
  featuredGuides: typeof featuredGuides;
  trustPoints: typeof trustPoints;
}

export async function loadHomepageData(): Promise<HomepageData> {
  const allCards = await getCollection("cards");
  const mainPageEntries = await getCollection("main-page");
  const mainPage = mainPageEntries[0];

  const cardsBySlug = new Map(
    allCards.map((card) => [slugFromEntry(card), card])
  );

  const featuredCards: FeaturedCardItem[] = (mainPage?.data.picks ?? [])
    .sort((a, b) => (a.order ?? 999) - (b.order ?? 999))
    .map((pick) => {
      const card = cardsBySlug.get(pick.card);
      if (!card) return null;
      return {
        card,
        slug: pick.card,
        label: pick.label,
        kicker: pick.kicker,
        description: pick.description,
        highlights: pick.highlights ?? [],
        cta: pick.cta ?? "View card details",
        annualFee: formatAnnualFeeShort(card.data.fees?.annual_fee),
      };
    })
    .filter((x): x is FeaturedCardItem => x != null);

  return {
    featuredCards,
    startingPoints,
    featuredGuides,
    trustPoints,
  };
}
