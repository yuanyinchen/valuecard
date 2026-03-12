# Card Hub 页面配置说明

**页面 URL**：`/cards/{cardSlug}/guides`  
**示例**：`/cards/chase-sapphire-preferred/guides`

---

## 数据流

1. **Guides**：从 `GUIDES_DIRECTORY_ISSUERS` 按 `card_slug` 读取，按 `category` 分组
2. **Overrides**：从 `src/data/card-hubs.yaml` 读取可选覆盖
3. **渲染**：固定模板，自动生成 sections、featured guides、hero tags

---

## card-hubs.yaml 结构

仅存储轻量级可选覆盖，按卡 slug 为 key：

```yaml
chase-sapphire-preferred:
  title: Chase Sapphire Preferred          # 可选，覆盖卡片标题
  description: Best-value travel card...   # 可选，覆盖页面描述
  related_cards:                           # 可选，Related Cards 的 slug 列表
    - chase-sapphire-reserve
    - chase-freedom-unlimited
    - amex-gold
  related_guides:                          # 可选，Related Guides 列表
    - label: How much Ultimate Rewards points are worth
      href: /guides/points-rewards?program=ultimate-rewards
    - label: Best Chase transfer partners
      href: /guides/points-rewards?program=ultimate-rewards
```

**fallback**：
- 无 `related_cards` 时使用 `cardEntry.data.comparable_cards`
- 无 `related_guides` 时使用默认列表
- 无 `title` 时使用 `cardEntry.data.title` 或 slug 转 title

---

## GUIDES_DIRECTORY_ISSUERS 中的 guide 结构

每个 guide 需包含 `category`，用于分组：

```ts
{
  title: string;
  href: string;
  category: string;   // Overview | Benefits | Rewards | Strategy | Comparisons
  summary?: string;   // 可选，用于 Essential guides 和 Browse by topic
  weight: number;     // 越高越重要，Essential guides 按 weight 从高到低取前 3 个
}
```

**Section 过滤**：`guides` 为空的 category 不展示。

---

## 相关文件

- 覆盖配置：`src/data/card-hubs.yaml`
- 加载逻辑：`src/data/card-hubs.ts`
- Guides 数据：`src/data/guides.ts` → `GUIDES_DIRECTORY_ISSUERS`、`CATEGORY_DESCRIPTIONS`
- 页面：`src/pages/cards/[cardSlug]/guides.astro`
