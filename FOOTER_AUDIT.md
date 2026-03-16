# Footer DOM 重复审计报告

## 一、必须保留双份的地方

### 1. Footer columns（grid）vs Mobile accordion（details）

**现状**：Desktop 用 `grid` 多列布局，Mobile 用 `<details>` 折叠手风琴。

**结论**：**必须保留双份 DOM**

**原因**：
- 两种结构本质不同：grid 是静态多列，accordion 需要 `<details>` + `<summary>` 实现折叠
- `<details>` 折叠时，内部内容由浏览器 `display: none` 隐藏，**无法用纯 CSS 在 desktop 上强制显示**
- 若用单一 `<details>` 结构：`open={index === 0}` 时 mobile 正确，但 desktop 上第 2–5 个会折叠、内容不显示；若全部 `open`，则 mobile 失去 accordion 交互
- 因此：grid 和 accordion 需要两套 DOM，但**数据源可统一**

---

## 二、可以合并的地方

### 2. footer_columns vs mobile_sections 数据

**现状**：`footer.yaml` 中 `footer_columns` 与 `mobile_sections` 分别定义，内容高度重复（仅部分 section 的 link 数量不同）。

**结论**：**可合并**

**原因**：两套数据结构相同（title + links），可只保留 `footer_columns`，删除 `mobile_sections`。Desktop grid 和 mobile accordion 都从同一数据源渲染。若产品上希望 mobile 少显示部分链接，可在 `footer_columns` 的 link 上增加 `mobile_hidden: true` 等标记，或暂时统一显示全部。

---

### 3. Brand 区域（ValueCard.AI + description）

**现状**：Desktop 的 brand 在 grid 第一列内，Mobile 的 brand 在独立 div，两处 DOM 重复。

**结论**：**可合并**（有布局取舍）

**原因**：Brand 内容完全相同，可抽成单一块，放在 grid 与 accordion 之上。**取舍**：原 desktop 是 brand 与 5 列 links 同一行；抽出后 brand 变为独立块在上方、links 在下方。若需严格保持原同一行布局，则 brand 无法合并。

---

### 4. Affiliate disclosure 长短两版

**现状**：
- Mobile：`affiliate_disclosure_short`（约 60 字）
- Desktop：`affiliate_disclosure`（约 120 字，多一句 "This may influence how products appear..."）

**结论**：**可合并**

**原因**：完整版仅多一句，在 mobile 上多 1–2 行即可完整展示，无需单独维护短版。统一使用 `affiliate_disclosure`，删除 `affiliate_disclosure_short`。

---

### 5. Privacy / Terms / Cookies 文案

**现状**：
- Mobile：`Privacy` / `Terms` / `Cookies`
- Desktop：`Privacy Policy` / `Terms of Service` / `Cookie Policy`

**结论**：**可合并**

**原因**：链接 href 相同，仅展示文案不同。长文案在 footer 底部空间足够，统一用长文案即可。

---

### 6. Copyright 文案

**现状**：
- Mobile：`© 2026 ValueCard.AI`
- Desktop：`© 2026 ValueCard.AI. All rights reserved.`

**结论**：**可合并**

**原因**：统一用长文案，对布局影响很小。

---

## 三、审计汇总

| 项目 | 必要双份 | 可合并 | 说明 |
|------|----------|--------|------|
| Grid vs Accordion DOM | ✓ | | 结构不同，details 折叠无法用 CSS 覆盖 |
| footer_columns vs mobile_sections 数据 | | ✓ | 删除 mobile_sections，统一用 footer_columns |
| Brand 区域 | | ✓ | 抽成独立块，单份 |
| Affiliate disclosure | | ✓ | 用完整版，删除 short |
| Legal 链接文案 | | ✓ | 用长文案 |
| Copyright | | ✓ | 用长文案 |

---

## 四、重构后 DOM 结构变化

**Before**：
- Brand：2 份（desktop grid 内 + mobile 独立块）
- Link columns：2 份（grid 5 列 + accordion 5 个 details）
- Affiliate：2 份 span
- Legal：6 份 span（3 个链接 × 2）
- Copyright：2 份 span

**After**：
- Brand：1 份
- Link columns：2 份（保留，因 grid/accordion 必须双份）
- Affiliate：1 份
- Legal：3 份（每个链接 1 份）
- Copyright：1 份

**数据**：删除 `mobile_sections`、`affiliate_disclosure_short`，统一使用 `footer_columns` 和 `affiliate_disclosure`。
