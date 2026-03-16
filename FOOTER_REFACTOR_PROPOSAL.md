# Footer 重构代码建议

## 1. footer.yaml 修改

删除 `mobile_sections` 和 `affiliate_disclosure_short`，保留 `footer_columns` 和 `affiliate_disclosure`。

```yaml
# 删除整个 mobile_sections 块（76-124 行）

# 删除 affiliate_disclosure_short，只保留 affiliate_disclosure
affiliate_disclosure: ValueCard.AI may receive compensation from credit card issuers when users apply through links on this site. This may influence how products appear, but our editorial opinions remain independent.
```

## 2. footer.ts 修改

```typescript
export interface FooterData {
  popular_categories: FooterLink[];
  footer_columns: FooterColumn[];
  // mobile_sections: FooterColumn[];  // 删除
  brand_description: string;
  affiliate_disclosure: string;
  // affiliate_disclosure_short: string;  // 删除
}
```

## 3. Layout.astro Footer 重构

```astro
        <!-- Footer -->
        <footer class="bg-slate-950 text-slate-100">
            <!-- Brand: 单份，desktop/mobile 共用 -->
            <div class="border-b border-slate-800 px-5 py-7 md:px-8 md:pt-10 md:pb-0">
                <div class="max-w-7xl mx-auto md:pb-10">
                    <div class="text-3xl font-bold tracking-tight">ValueCard.AI</div>
                    <p class="mt-4 max-w-sm text-sm leading-7 text-slate-400">
                        {footerData.brand_description}
                    </p>
                </div>
            </div>

            <!-- Link columns: 必须双份（grid vs accordion 结构不同） -->
            <!-- Desktop: grid -->
            <div class="hidden md:block border-b border-slate-800">
                <div class="max-w-7xl mx-auto px-8 py-10 grid gap-10 grid-cols-[1fr_1fr_1fr_1fr_1fr]">
                    {footerData.footer_columns.map((column) => (
                        <div>
                            <div class="text-sm font-semibold uppercase tracking-[0.18em] text-slate-500">{column.title}</div>
                            <ul class="mt-4 space-y-3 text-sm text-slate-300">
                                {column.links.map((link) => (
                                    <li>
                                        <a href={link.href} class="transition hover:text-white">
                                            {link.label}
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>
            </div>

            <!-- Mobile: accordion -->
            <div class="md:hidden divide-y divide-slate-800">
                {footerData.footer_columns.map((section, index) => (
                    <details class="group px-5 py-4" open={index === 0}>
                        <summary class="flex cursor-pointer list-none items-center justify-between text-sm font-semibold uppercase tracking-[0.16em] text-slate-400">
                            {section.title}
                            <span class="text-slate-500 transition group-open:rotate-45">+</span>
                        </summary>
                        <ul class="mt-4 space-y-3 text-sm text-slate-300">
                            {section.links.map((link) => (
                                <li>
                                    <a href={link.href} class="transition hover:text-white">
                                        {link.label}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </details>
                ))}
            </div>

            <!-- Affiliate disclosure: 单份 -->
            <div class="border-t border-slate-800 px-5 py-6 md:border-t-0 md:border-b md:px-8 md:py-7">
                <div class="max-w-6xl mx-auto md:max-w-7xl md:mx-auto">
                    <div class="text-sm font-semibold uppercase tracking-[0.16em] md:tracking-[0.18em] text-slate-500">Affiliate disclosure</div>
                    <p class="mt-3 max-w-4xl text-sm leading-7 text-slate-400">
                        {footerData.affiliate_disclosure}
                    </p>
                </div>
            </div>

            <!-- Legal: 单份文案 -->
            <div class="flex flex-col gap-4 border-t border-slate-800 px-5 py-5 text-sm text-slate-400 md:flex-row md:items-center md:justify-between md:border-0 md:py-6 md:px-8 md:max-w-7xl md:mx-auto">
                <div class="max-w-6xl mx-auto w-full md:max-w-none md:mx-0">© 2026 ValueCard.AI. All rights reserved.</div>
                <div class="flex flex-wrap gap-4 max-w-6xl mx-auto w-full md:max-w-none md:mx-0 md:justify-end md:gap-5">
                    <a href="/privacy" class="transition hover:text-white">Privacy Policy</a>
                    <a href="/terms" class="transition hover:text-white">Terms of Service</a>
                    <a href="/privacy#cookies" class="transition hover:text-white">Cookie Policy</a>
                </div>
            </div>
        </footer>
```

## 4. 变更说明

| 变更 | 效果 |
|------|------|
| Brand 抽成独立块 | 从 2 份 DOM 减为 1 份 |
| 删除 mobile_sections | 数据源统一，维护一处 |
| 删除 affiliate_disclosure_short | 从 2 份 span 减为 1 份 |
| Legal 统一长文案 | 从 6 份 span 减为 3 份 |
| Copyright 统一长文案 | 从 2 份 span 减为 1 份 |
| Grid 列数 | 原 6 列（brand+5），brand 抽出后改为 5 列 |

**注意**：
- Desktop grid 原为 `grid-cols-[1.2fr_1fr_1fr_1fr_1fr_1fr]`，第一列 1.2fr 给 brand。Brand 抽出后，grid 仅剩 5 列，改为 `grid-cols-[1fr_1fr_1fr_1fr_1fr]`。
- **布局变化**：原 desktop 是 brand 与 5 列 links 同一行。抽出后 brand 变为独立块在上方，links 在下方。若需保持原「brand 与 links 同一行」的布局，则 brand 无法合并为单份，需保留在 grid 第一列内。
