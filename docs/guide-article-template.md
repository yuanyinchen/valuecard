# Guide Article Template

**URL**: `/cards/{card_slug}/{guide_slug}`  
**Example**: `/cards/chase-sapphire-preferred/annual-fee-worth-it`

## Content location

`src/content/guides/{card_slug}/{guide_slug}.md`

## Frontmatter schema

```yaml
title: string           # Required
description: string     # Optional, short intro paragraph
key_takeaways: string[] # Optional, rendered in Key Takeaways box
card_slug: string       # Required, e.g. chase-sapphire-preferred
category: string        # Optional, e.g. Overview, Benefits
issuer: string         # Optional, e.g. Chase
updated_at: string      # Optional, ISO date e.g. "2026-03-01"
```

## Page structure

1. **Breadcrumb** – Cards / {Card Name} / Guides / {Title}
2. **Title** – H1
3. **Updated date** – Formatted from `updated_at`
4. **Intro** – From `description`
5. **Key Takeaways** – Bullet list from `key_takeaways`
6. **Article content** – Markdown body
7. **Related guides** – Auto-generated from `GUIDES_DIRECTORY_ISSUERS` (same card, exclude current)

## Related guides logic

- Same `card_slug`
- Excludes current guide
- Up to 5 guides
- Link to "View all {card} guides" at bottom
