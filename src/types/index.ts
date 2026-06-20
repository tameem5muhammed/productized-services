// ─── TIER ───────────────────────────────────────────────────────────────────
export interface Tier {
  id: string;
  label: string;          // e.g. "Starter", "Growth", "Enterprise"
  color?: string;         // Optional custom color (CSS value or Tailwind class)
  order: number;          // For sorting tiers
}

// ─── CATEGORY ────────────────────────────────────────────────────────────────
export interface Category {
  id: string;
  label: string;          // e.g. "Graphic Design"
  slug: string;           // e.g. "graphic-design"
  parentId?: string;      // For subcategories — links to another Category's id
  icon?: string;          // Optional icon name (lucide-react)
}

// ─── PRICE ───────────────────────────────────────────────────────────────────
export type Currency = "NGN" | "USD";

export interface Price {
  amount: number;
  currency: Currency;
  note?: string;          // e.g. "per month", "one-time"
}

// ─── ADD-ON ──────────────────────────────────────────────────────────────────
export interface AddOn {
  id: string;
  label: string;          // e.g. "Extra revision round"
  price: Price;
  description?: string;
}

// ─── FEATURE ─────────────────────────────────────────────────────────────────
export interface Feature {
  id: string;
  label: string;          // e.g. "3 logo concepts"
  included: boolean;      // Useful for comparison tables
  highlight?: boolean;    // Makes it visually stand out
}

// ─── BONUS ───────────────────────────────────────────────────────────────────
export interface Bonus {
  id: string;
  label: string;          // e.g. "Brand style guide PDF"
  value?: Price;          // Optional "worth ₦50,000" callout
}

// ─── USE CASE ────────────────────────────────────────────────────────────────
export interface UseCase {
  id: string;
  label: string;          // e.g. "Startups launching a new brand"
}

// ─── CONTACT / SOCIAL ────────────────────────────────────────────────────────
export interface Social {
  platform: "whatsapp" | "instagram" | "twitter" | "email" | "website" | "linkedin";
  handle: string;         // e.g. "@myagency"
  url: string;            // Full URL or mailto:
}

// ─── PACKAGE ─────────────────────────────────────────────────────────────────
export interface Package {
  id: string;
  slug: string;           // URL-friendly id: "logo-design-starter"
  title: string;
  subtitle?: string;      // Optional tagline shown under title
  description: string;    // "What You Get" — supports markdown or plain text
  images?: string[];      // Array of image paths/URLs
  features: Feature[];    // Services / Deliverables / What's included
  useCases: UseCase[];    // Best For
  bonuses?: Bonus[];
  price: Price;
  tier: Tier;
  category: Category;
  addOns?: AddOn[];       // Add-ons available for THIS package specifically
  socials?: Social[];     // CTA: contact / social links
  isHighlighted?: boolean;// Visual "recommended" flag
  createdAt?: Date;
}

// ─── THEME ───────────────────────────────────────────────────────────────────
export interface ThemeConfig {
  primaryColor: string;   // CSS variable or Tailwind color
  accentColor: string;
  fontFamily?: string;
  borderRadius?: "none" | "sm" | "md" | "lg" | "xl";
  cardStyle?: "flat" | "shadow" | "bordered";
}

// ─── FILTER STATE ────────────────────────────────────────────────────────────
export interface FilterState {
  categoryId?: string;
  tierId?: string;
  search?: string;
}