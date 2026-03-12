# Card Review Page – Layout & Components

## 1. Layout review & UI improvements (Hero & Alternative Cards unchanged)

- **Section consistency**: Use one border style (`border border-slate-100`), one radius (`rounded-lg`), and consistent padding (`p-6` on mobile, `p-6 sm:p-8` on desktop). Flat, no shadows.
- **Typography**: Section titles unified to `text-sm font-bold text-gray-900` with `mb-4`. Body text `text-sm text-gray-600`.
- **Pros/Cons/Best For**: Keep 3-column grid; on small screens use single column with consistent card height. Add a light border between columns on larger screens for separation.
- **Rewards / Points / Perks**: Present as simple lists or key–value blocks; avoid heavy styling. Use `rewards.earn`, `rewards.point_value_cpp`, and `perks` from frontmatter where available.
- **Guides**: Keep accordion; reduce padding on mobile (`px-4 py-3`). "View all" stays a text link.
- **Spacing**: Use `space-y-12` (or `space-y-16`) between major sections for clear hierarchy.
- **Accessibility**: Ensure section headings are in order (h2 for main sections). Keep "Apply Now" as a single prominent CTA.

## 2. Section order (unchanged)

1. Hero  
2. Pros / Cons / Best For  
3. Rewards Breakdown  
4. Points Value Analysis  
5. Perks & Benefits  
6. Approval Strategy  
7. Compare  
8. Guides  
9. Alternative Cards  

## 3. Component names & folder structure (implemented)

```
src/components/
  CardDetail.astro           # Page composer; passes data into card-detail/*
  card-detail/
    CardHero.astro           # Hero (image, title, stats, score, CTA)
    CardProsCons.astro       # Pros, Cons, Best For (3-col)
    CardRewardsBreakdown.astro  # From rewards.earn
    CardPointsValue.astro    # From rewards.point_value_cpp
    CardPerks.astro          # From perks.credits, perks.protections
    CardApprovalStrategy.astro   # From eligibility.rules
    CardCompare.astro        # Compare CTA + comparable_cards
    CardDetails.astro        # Wrapper for markdown Content (card body)
    CardGuides.astro         # Related wiki accordion
    CardAlternatives.astro   # Related cards grid
```

## 4. Responsive layout

- **Container**: `max-w-5xl mx-auto px-4 sm:px-6`; reduce horizontal padding on very small screens.
- **Hero**: Stack image above copy on small screens (`flex-col`), side-by-side from `sm:flex-row`. Stats row: allow wrap and slightly smaller min-width on mobile.
- **Pros/Cons/Best For**: `grid grid-cols-1 sm:grid-cols-3 gap-4`; single column on mobile.
- **Alternatives**: `grid grid-cols-1 xs:grid-cols-2 sm:grid-cols-3 gap-4` (use 2 cols on larger phones if desired).
- **Guides accordion**: Full width; tap-friendly summary padding.
- **Section titles**: No layout change; ensure they don’t wrap awkwardly (e.g. `truncate` or allow wrap with consistent line-height).

## 5. Design rules (minimal & flat)

- No box-shadows on section cards.
- Borders: `border border-slate-100` or `border-slate-200`.
- Backgrounds: `bg-white` for cards, `bg-gray-50` for page.
- Accent: Use existing cyan for primary CTA and key links only.
- No decorative icons except where already used (e.g. check in Best For, chevron in accordion).
