/**
 * Shared utilities for building card list item data.
 * Used by /cards page and CardListItem component.
 */

export const slugFromEntry = (entry: { id?: string; slug?: string }) =>
  (entry as any).id?.split("/").pop()?.replace(/\.md$/, "") ?? (entry as any).slug ?? "";

export const toTitleCase = (value: string) =>
  value
    .replace(/[_-]/g, " ")
    .replace(/\b\w/g, (char) => char.toUpperCase());

export const formatAnnualFee = (fee?: number) => {
  if (fee == null) return "Fee not listed";
  if (fee === 0) return "No annual fee";
  return `$${fee} annual fee`;
};

export const formatWelcomeBonus = (wo: { bonus?: number; currency?: string } | undefined) => {
  if (!wo?.bonus) return "—";
  const k = wo.bonus >= 1000 ? `${Math.round(wo.bonus / 1000)}k` : String(wo.bonus);
  return `${k} ${wo.currency ?? "points"}`;
};

export const mapCreditScoreBucket = (entry: any) => {
  const label = entry.data?.credit_score?.label?.toLowerCase?.();
  if (label?.includes("excellent")) return "Excellent";
  if (label?.includes("good")) return "Good";
  if (label?.includes("fair")) return "Fair";

  const score = entry.data?.approval?.recommended_credit_score;
  if (typeof score === "number") {
    if (score >= 740) return "Excellent";
    if (score >= 670) return "Good";
    return "Fair";
  }

  return "Excellent";
};

export const mapRewardsType = (entry: any) => {
  const tags = entry.data?.tags ?? [];
  if (tags.some((tag: string) => /cash\s*back|cashback/i.test(tag))) {
    return "Cash Back";
  }

  const currency = entry.data?.rewards?.currency?.toLowerCase?.() ?? "";
  if (currency.includes("cash")) return "Cash Back";
  return "Points";
};

export const buildHighlights = (entry: any) => {
  const earn = entry.data?.rewards?.earn ?? [];
  const highlights: string[] = [];
  const seen = new Set<string>();

  for (const item of earn) {
    if (item.multiplier <= 1) continue;
    const label =
      item.channel === "chase_travel"
        ? `${item.multiplier}x travel portal`
        : `${item.multiplier}x ${toTitleCase(item.category ?? "")}`;
    if (seen.has(label)) continue;
    seen.add(label);
    highlights.push(label);
    if (highlights.length === 2) break;
  }

  const welcomeOffer = entry.data?.welcome_offer;
  if (welcomeOffer?.bonus) {
    const bonus =
      welcomeOffer.bonus >= 1000
        ? `${Math.round(welcomeOffer.bonus / 1000)}k`
        : `${welcomeOffer.bonus}`;
    highlights.push(`${bonus} ${welcomeOffer.currency ?? "points"} offer`);
  }

  const hasNoFtf = entry.data?.fees?.foreign_txn_fee === 0;
  if (hasNoFtf) highlights.push("No FTF");

  return highlights.slice(0, 4);
};

export const badgeFor = (entry: any) => {
  const tags = entry.data?.tags ?? [];
  if (tags.length > 0) {
    const first = tags[0];
    const label = first === "cashback" ? "cash back" : toTitleCase(first);
    return `Best for ${label}`;
  }
  if (entry.data?.best_for?.length) {
    const first = entry.data.best_for[0];
    return first.length > 32 ? `${first.slice(0, 32)}...` : first;
  }
  return "Card overview";
};

export const quickCategoriesFor = (entry: any) => {
  const categories = new Set<string>();
  categories.add("All");

  const earn = entry.data?.rewards?.earn ?? [];
  for (const item of earn) {
    const category = String(item.category ?? "").toLowerCase();
    const type = String(item.type ?? "").toLowerCase();

    if (category.includes("travel")) categories.add("Travel");
    if (category.includes("dining")) categories.add("Dining");
    if (category.includes("grocery") || category.includes("grocer")) categories.add("Grocery");
    if (category.includes("gas")) categories.add("Gas");
    if (category.includes("hotel") || String(item.notes ?? "").toLowerCase().includes("hotel"))
      categories.add("Hotels");
    if (category === "other") categories.add("General Spending");
    if (type.includes("hotel")) categories.add("Hotels");
  }

  const tags = (entry.data?.tags ?? []).map((tag: string) => tag.toLowerCase());
  if (tags.includes("travel")) categories.add("Travel");
  if (tags.includes("dining")) categories.add("Dining");
  if (tags.includes("hotel")) categories.add("Hotels");

  if (categories.size === 1) categories.add("General Spending");
  return Array.from(categories);
};

export const starRatingFromExpertScore = (expertScore: number) => {
  const score = expertScore <= 10 ? expertScore * 10 : expertScore;
  if (score >= 95) return 5;
  if (score >= 90) return 4.5;
  if (score >= 80) return 4;
  if (score >= 70) return 3.5;
  if (score >= 60) return 3;
  if (score >= 50) return 2.5;
  if (score >= 40) return 2;
  return 1;
};

export interface CardListItemData {
  slug: string;
  title: string;
  subtitle: string;
  bank: string;
  expertScore: number;
  starRating: number;
  image: unknown;
  welcomeBonus: string;
  annualFee: string;
  annualFeeValue: number;
  welcomeOfferValue: number;
  badge: string;
  highlights: string[];
  rewardsType: string;
  referralUrl: string;
  creditScore?: string;
  quickCategories?: string[];
  searchText?: string;
}

/** Build CardListItemData from a content collection entry */
export function buildCardListItemData(entry: any): CardListItemData {
  const slug = slugFromEntry(entry);
  const expertScore = entry.data?.expert_score ?? 0;

  return {
    slug,
    title: entry.data?.title ?? "Card",
    subtitle: entry.data?.subtitle ?? "Independent card review and analysis.",
    bank: entry.data?.issuer ?? "Unknown",
    expertScore,
    starRating: starRatingFromExpertScore(expertScore),
    image: entry.data?.image,
    welcomeBonus: formatWelcomeBonus(entry.data?.welcome_offer),
    annualFee:
      entry.data?.fees?.annual_fee != null ? `$${entry.data.fees.annual_fee}` : "—",
    annualFeeValue: entry.data?.fees?.annual_fee ?? 0,
    welcomeOfferValue:
      entry.data?.welcome_offer?.estimated_value ??
      entry.data?.welcome_offer?.bonus ??
      0,
    badge: badgeFor(entry),
    highlights: buildHighlights(entry),
    rewardsType: mapRewardsType(entry),
    referralUrl: entry.data?.referral_url ?? "#",
    creditScore: mapCreditScoreBucket(entry),
    quickCategories: quickCategoriesFor(entry),
    searchText: [
      entry.data?.title,
      entry.data?.issuer ?? "Unknown",
      entry.data?.subtitle,
      ...(entry.data?.tags ?? []),
      ...(entry.data?.best_for ?? []),
    ]
      .filter(Boolean)
      .join(" ")
      .toLowerCase(),
  };
}
