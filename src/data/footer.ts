/**
 * Footer data loader - reads from footer.yaml
 */

import { parse } from "yaml";
import { readFileSync } from "fs";
import { join, dirname } from "path";
import { fileURLToPath } from "url";

const __dirname = dirname(fileURLToPath(import.meta.url));

export interface FooterLink {
  label: string;
  href: string;
}

export interface FooterColumn {
  title: string;
  links: FooterLink[];
}

export interface FooterData {
  popular_categories: FooterLink[];
  footer_columns: FooterColumn[];
  mobile_sections: FooterColumn[];
  brand_description: string;
  affiliate_disclosure: string;
  affiliate_disclosure_short: string;
}

let footerCache: FooterData | null = null;

export function loadFooterData(): FooterData {
  if (footerCache) return footerCache;
  try {
    const path = join(__dirname, "footer.yaml");
    const raw = readFileSync(path, "utf-8");
    footerCache = parse(raw) as FooterData;
  } catch (e) {
    console.warn("Failed to load footer.yaml:", e);
    footerCache = {
      popular_categories: [],
      footer_columns: [],
      mobile_sections: [],
      brand_description: "Independent credit card reviews, comparisons, and practical guides.",
      affiliate_disclosure: "",
      affiliate_disclosure_short: "",
    };
  }
  return footerCache!;
}
