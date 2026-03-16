/**
 * Footer data - imported as static module from footer.yaml
 */

import footerData from "./footer.yaml";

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
  brand_description: string;
  affiliate_disclosure: string;
}

export default footerData as FooterData;
