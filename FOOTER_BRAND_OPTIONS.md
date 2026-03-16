# Brand 区域合并方案对比

当前 brand（ValueCard.AI + description）在 desktop 和 mobile 各有一份 DOM，内容完全相同。合并会减少重复，但会影响 desktop 布局。

---

## 方案 A：保持现状（当前实现）

**结构**：
- Desktop：brand 在 grid 第一列内，与 5 列 links 同一行
- Mobile：brand 在独立块，下方接 accordion

**布局示意**：
```
Desktop:
┌─────────────────┬────────┬────────┬────────┬────────┬────────┐
│ ValueCard.AI    │ Cards  │ Guides │ Best   │Issuers │ About  │
│ description     │ links  │ links  │ links  │ links  │ links  │
└─────────────────┴────────┴────────┴────────┴────────┴────────┘

Mobile:
┌─────────────────────────────────────┐
│ ValueCard.AI                         │
│ description                          │
├─────────────────────────────────────┤
│ Cards                          [+]   │
│ Guides                         [+]   │
│ ...                                  │
└─────────────────────────────────────┘
```

**DOM**：2 份（desktop grid 内 1 份 + mobile 独立块 1 份）

---

## 方案 B：合并为单份，brand 抽出为独立块

**结构**：
- Brand 抽成 footer 顶部独立块，desktop/mobile 共用
- Desktop：brand 块在上方，下方 grid 仅 5 列 links
- Mobile：brand 块在上方，下方 accordion

**布局示意**：
```
Desktop:
┌─────────────────────────────────────────────────────────────┐
│ ValueCard.AI                                                 │
│ description                                                  │
├────────┬────────┬────────┬────────┬──────────────────────────┤
│ Cards  │ Guides │ Best   │Issuers │ About                    │
│ links  │ links  │ links  │ links  │ links                    │
└────────┴────────┴────────┴────────┴──────────────────────────┘

Mobile: 同方案 A
```

**DOM**：1 份

**视觉变化**：Desktop 上 brand 从「与 links 同一行」变为「独立一行在上方」，links 区域变窄（5 列等分，无 1.2fr 的 brand 列）。

---

## 对比

| 项目 | 方案 A（现状） | 方案 B（合并） |
|------|----------------|----------------|
| Brand DOM | 2 份 | 1 份 |
| Desktop 布局 | brand 与 links 同一行 | brand 独立行，links 在下方 |
| 实现 | 无需改动 | 抽 brand 块，grid 改为 5 列 |

若需保持 desktop 原布局，选方案 A；若可接受 brand 独立行，选方案 B 减少 DOM。
