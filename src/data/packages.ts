import { Package, Tier, Category, AddOn } from "@/types";

export const tiers: Tier[] = [
  { id: "starter",    label: "Starter",    color: "#6B7280", order: 1 },
  { id: "growth",     label: "Growth",     color: "#7C3AED", order: 2 },
  { id: "enterprise", label: "Enterprise", color: "#D97706", order: 3 },
];

export const categories: Category[] = [
  { id: "graphic-design", label: "Graphic Design", slug: "graphic-design" },
  { id: "logo-design",    label: "Logo Design",    slug: "logo-design",    parentId: "graphic-design" },
  { id: "brand-identity", label: "Brand Identity", slug: "brand-identity", parentId: "graphic-design" },
  { id: "web-design",     label: "Web Design",     slug: "web-design" },
];

export const globalAddOns: AddOn[] = [
  { id: "extra-revision", label: "Extra revision round",  price: { amount: 15000,  currency: "NGN" } },
  { id: "rush-delivery",  label: "Rush delivery (48hrs)", price: { amount: 25000,  currency: "NGN" } },
  { id: "source-files",   label: "Source files (AI/PSD)", price: { amount: 20000,  currency: "NGN" } },
];

export const packages: Package[] = [
  {
    id:       "1",
    slug:     "logo-design-starter",
    title:    "Logo Design — Starter",
    subtitle: "A clean, professional logo to launch your brand",
    description: "Perfect for new businesses who need a strong visual identity without the enterprise price tag. You'll get a professional logo crafted with intention and delivered ready to use everywhere.",
    tier:     tiers[0],
    category: categories[1],
    price:    { amount: 75000, currency: "NGN" },
    features: [
      { id: "f1", label: "2 logo concepts",           included: true },
      { id: "f2", label: "2 revision rounds",          included: true },
      { id: "f3", label: "PNG, SVG, PDF files",        included: true },
      { id: "f4", label: "Black & white versions",     included: true },
      { id: "f5", label: "Brand style guide",          included: false },
      { id: "f6", label: "Social media kit",           included: false },
    ],
    useCases: [
      { id: "u1", label: "New business launching a brand" },
      { id: "u2", label: "Solopreneurs and freelancers" },
      { id: "u3", label: "Side projects needing an identity" },
    ],
    bonuses: [
      { id: "b1", label: "Favicon version", value: { amount: 10000, currency: "NGN" } },
    ],
    socials: [
      { platform: "whatsapp", handle: "+234 800 000 0000", url: "https://wa.me/2348000000000" },
      { platform: "instagram", handle: "@youragency", url: "https://instagram.com/youragency" },
    ],
  },
  {
    id:       "2",
    slug:     "logo-design-growth",
    title:    "Logo Design — Growth",
    subtitle: "A complete brand identity system",
    description: "Everything in Starter, plus a full brand system your team can use consistently across every touchpoint.",
    tier:     tiers[1],
    category: categories[1],
    price:    { amount: 150000, currency: "NGN" },
    isHighlighted: true,
    features: [
      { id: "f1", label: "4 logo concepts",         included: true,  highlight: true },
      { id: "f2", label: "Unlimited revisions",     included: true,  highlight: true },
      { id: "f3", label: "All file formats",        included: true },
      { id: "f4", label: "Black & white versions",  included: true },
      { id: "f5", label: "Brand style guide",       included: true,  highlight: true },
      { id: "f6", label: "Social media kit",        included: true },
    ],
    useCases: [
      { id: "u1", label: "Growing startups and SMEs" },
      { id: "u2", label: "Rebranding an existing business" },
      { id: "u3", label: "Businesses building a team" },
    ],
    bonuses: [
      { id: "b1", label: "Business card design",    value: { amount: 30000, currency: "NGN" } },
      { id: "b2", label: "Email signature template", value: { amount: 15000, currency: "NGN" } },
    ],
    socials: [
      { platform: "whatsapp", handle: "+234 800 000 0000", url: "https://wa.me/2348000000000" },
    ],
  },
];