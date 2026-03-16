import { defineCollection, z } from 'astro:content';

// New structured schema (matches docs/credit_card_template)

const creditScoreSchema = z.object({
  label: z.string(),
  min: z.number().optional(),
});

const feeCapSchema = z.object({
  amount: z.number().nullable().optional(),
  period: z.string().nullable().optional(),
});

const earnItemSchema = z
  .object({
    multiplier: z.number().optional(),
    category: z.string().optional(),
    channel: z.string().optional(),
    exclusions: z.array(z.string()).optional(),
    cap: feeCapSchema.optional(),
    notes: z.string().optional(),
    label: z.string().optional(),
  })
  .refine((data) => (data.multiplier != null) || ((data.category?.length ?? 0) > 0) || (typeof data.notes === "string" && data.notes.trim().length > 0), {
    message: "Earn item must have at least one of: multiplier, category, or notes",
  });

const rewardsCurrencySchema = z.enum(["points", "miles", "cashback"]);

const rewardsSchema = z.object({
  currency: rewardsCurrencySchema.optional(),
  point_value_cpp: z
    .object({
      min: z.number().optional(),
      max: z.number().optional(),
    })
    .optional(),
  earn: z.array(earnItemSchema).optional(),
  summary: z.string().optional(),
  summary_label: z.string().optional(),
  "rewards-take": z.string().optional(),
});

const welcomeOfferSchema = z.object({
  bonus: z.number(),
  currency: rewardsCurrencySchema.optional(),
  spend_requirement: z
    .object({
      amount: z.number(),
      months: z.number(),
    })
    .optional(),
  estimated_value: z.number().optional(),
});

const feesSchema = z.object({
  annual_fee: z.number().optional(),
  foreign_txn_fee: z.number().optional(),
});

const aprIntroSchema = z.object({
  rate: z.number().optional(),
  months: z.number().optional(),
});

const aprRegularSchema = z.object({
  min: z.number().optional(),
  max: z.number().optional(),
  type: z.string().optional(),
});

const aprSchema = z.object({
  purchase_intro: aprIntroSchema.optional(),
  bt_intro: aprIntroSchema.optional(),
  regular: aprRegularSchema.optional(),
});

const perkCreditSchema = z.object({
  type: z.string(),
  amount: z.number().optional(),
  period: z.string().optional(),
  notes: z.string().optional(),
  weight: z.string().optional(),
});

/** New format: category + items with title/notes */
const perkCategoryItemSchema = z.object({
  title: z.string(),
  notes: z.string().optional(),
});

const perkCategorySchema = z.object({
  category: z.string(),
  items: z.array(perkCategoryItemSchema),
});

const perkBenefitSchema = z.object({
  title: z.string(),
  summary: z.string().optional(),
  details: z.string().nullable().optional(),
});

const perksObjectSchema = z.object({
  credits: z
    .union([z.array(perkCreditSchema), z.array(perkCategorySchema)])
    .optional(),
  protections: z.array(z.string()).optional(),
  benefits: z.array(perkBenefitSchema).optional(),
});

/** perks can be: old format { credits, protections, benefits } OR new format [ { category, items } ] */
const perksSchema = z.union([
  perksObjectSchema,
  z.array(perkCategorySchema),
]);

const eligibilitySchema = z.object({
  rules: z.array(z.string()).optional(),
});

const approvalIssuerRuleSchema = z.object({
  rule: z.string(),
  description: z.string().optional(),
});

const approvalSchema = z.object({
  difficulty: z.enum(["easy", "medium", "hard"]).optional(),
  recommended_credit_score: z.number().optional(),
  issuer_rules: z.array(approvalIssuerRuleSchema).optional(),
  tips: z.array(z.string()).optional(),
});

const metaSchema = z.object({
  last_verified: z.string().optional(),
});

const pointsValueRedemptionSchema = z.object({
  type: z.string(),
  cpp_min: z.number().optional(),
  cpp_max: z.number().optional(),
  cpp: z.number().optional(),
});

const exampleRedemptionItemSchema = z.object({
  partner: z.string(),
  points: z.number(),
  value_usd: z.number(),
  value_label: z.string().optional(),
  cpp: z.number().optional(),
  description: z.string().optional(),
});

const pointsValueSchema = z.object({
  currency: z.string().optional(),
  typical_cpp: z
    .object({
      min: z.number().optional(),
      max: z.number().optional(),
    })
    .optional(),
  redemptions: z.array(pointsValueRedemptionSchema).optional(),
  example_redemption: z.array(exampleRedemptionItemSchema).optional(),
  partners: z.array(z.string()).optional(),
});

/** Prose entry: section-only, lives alongside main card in {issuer}/{card}/ folder */
const cardProseEntrySchema = z.object({
  section: z.enum(["expert-summary", "rewards-take", "annual-fee-value"]),
});

/** Cards collection: main card + optional prose files in same folder. Use snake_case. */
const cards = defineCollection({
  type: 'content',
  schema: ({ image }) =>
    z.union([
      cardProseEntrySchema,
      z.object({
        title: z.string(),
        id: z.string().optional(),
      subtitle: z.string().optional(),
      issuer: z.string().optional(),
      issuer_id: z.string().optional(),
      network: z.string().optional(),
      image: z.union([image(), z.string()]),
      application_status: z.string().optional(),
      referral_url: z.string().optional(),
      tags: z.array(z.string()).optional(),
      expert_score: z.number().min(0).max(100).optional(),
      credit_score: creditScoreSchema.optional(),
      best_for: z.array(z.string()).optional(),
      quick_verdict: z.string().optional(),
      comparable_cards: z.array(z.string()).optional(),
      comparable_hints: z.record(z.string()).optional(),
      pros: z.array(z.string()).optional(),
      cons: z.array(z.string()).optional(),
      expert_summary: z.string().optional(),
      annual_fee_value: z.string().optional(),
      fees: feesSchema.optional(),
      apr: aprSchema.optional(),
      welcome_offer: welcomeOfferSchema.optional(),
      rewards: rewardsSchema.optional(),
      perks: perksSchema.optional(),
      points_value: pointsValueSchema.optional(),
      eligibility: eligibilitySchema.optional(),
      approval: approvalSchema.optional(),
      meta: metaSchema.optional(),
      }),
    ]),
});

const compare = defineCollection({
  type: 'content',
  schema: z.discriminatedUnion("type", [
    z.object({
      type: z.literal("comparison"),
      title: z.string(),
      card_a: z.string(),
      card_b: z.string(),
      expert_summary: z.string().optional(),
      faqs: z.array(z.object({
        question: z.string(),
        answer: z.string(),
      })).optional(),
    }),
    z.object({
      type: z.literal("relations"),
      title: z.string(),
      pairs: z.array(z.object({
        card_a: z.string(),
        card_b: z.string(),
      })),
    }),
  ]),
});

const bestFor = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    subtitle: z.string(),
    last_updated: z.string().optional(),
    updated_note: z.string().optional(),
    quick_picks: z.array(
      z.object({
        card: z.string(),
        label: z.string().optional(),
        blurb: z.string().optional(),
      }),
    ).min(1),
    full_recommendations: z.array(
      z.object({
        card: z.string(),
        verdict: z.string().optional(),
        highlights: z.array(z.string()).max(3).optional(),
      }),
    ).min(1),
    how_we_chose: z.array(z.string()).min(1),
    faqs: z.array(
      z.object({
        question: z.string(),
        answer: z.string(),
      }),
    ).optional(),
    related_pages: z.array(
      z.object({
        title: z.string(),
        slug: z.string(),
      }),
    ).optional(),
  }),
});

const mainPagePickedCardSchema = z.object({
  card: z.string(),
  label: z.string(),
  kicker: z.string(),
  description: z.string(),
  highlights: z.array(z.string()).min(1).max(5),
  cta: z.string().optional(),
  order: z.number().optional(),
});

const mainPage = defineCollection({
  type: 'content',
  schema: z.object({
    picks: z.array(mainPagePickedCardSchema).min(1),
  }),
});

const featuredCardGuideSchema = z.object({
  title: z.string(),
  summary: z.string(),
  href: z.string(),
});

const featuredPointsGuideSchema = z.object({
  title: z.string(),
  summary: z.string(),
  tag: z.string(),
  href: z.string(),
});

const guidesHome = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string().optional(),
    featured_card_guides: z.array(featuredCardGuideSchema),
    featured_points_guides: z.array(featuredPointsGuideSchema),
  }),
});

const guides = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    description: z.string().optional(),
    key_takeaways: z.array(z.string()).optional(),
    card_slug: z.string(),
    category: z.string().optional(),
    issuer: z.string().optional(),
    updated_at: z.string().optional(),
  }),
});

export const collections = { cards, compare, "best-for": bestFor, "main-page": mainPage, "guides-home": guidesHome, guides };
