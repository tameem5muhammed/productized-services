import { db } from "./db";
import { Package, Tier, Category, AddOn } from "@/types";

// ── Retry wrapper for Neon cold starts ───────────────────────────────────────
async function withRetry<T>(fn: () => Promise<T>, retries = 4): Promise<T> {
  for (let i = 0; i < retries; i++) {
    try {
      return await fn();
    } catch (e: any) {
      const isConnectionError =
        e.message?.includes("Server has closed") ||
        e.message?.includes("Connection refused") ||
        e.message?.includes("timeout exceeded") ||
        e.code === "P1001" || e.code === "P1017";
      if (isConnectionError && i < retries - 1) {
        console.warn(`DB connection lost, retrying (${i + 1}/${retries})...`);
        await new Promise((r) => setTimeout(r, 1500 * (i + 1)));
        continue;
      }
      throw e;
    }
  }
  throw new Error("Max retries exceeded");
}

// ── Map raw Prisma result → Package type ─────────────────────────────────────
function mapPackage(p: any): Package {
  return {
    id:            p.id,
    slug:          p.slug,
    title:         p.title,
    subtitle:      p.subtitle ?? undefined,
    description:   p.description,
    images:        p.images,
    isHighlighted: p.isHighlighted,
    createdAt:     p.createdAt,
    price: {
      amount:   p.priceAmount,
      currency: p.priceCurrency as "NGN" | "USD",
      note:     p.priceNote ?? undefined,
    },
    tier: {
      id:    p.tier.id,
      label: p.tier.label,
      color: p.tier.color ?? undefined,
      order: p.tier.order,
    },
    category: {
      id:       p.category.id,
      label:    p.category.label,
      slug:     p.category.slug,
      parentId: p.category.parentId ?? undefined,
    },
    features: p.features
      .sort((a: any, b: any) => a.order - b.order)
      .map((f: any) => ({
        id:        f.id,
        label:     f.label,
        included:  f.included,
        highlight: f.highlight,
      })),
    useCases: p.useCases
      .sort((a: any, b: any) => a.order - b.order)
      .map((u: any) => ({ id: u.id, label: u.label })),
    bonuses: p.bonuses.map((b: any) => ({
      id:    b.id,
      label: b.label,
      value: b.valueAmount
        ? { amount: b.valueAmount, currency: b.valueCurrency as "NGN" | "USD" }
        : undefined,
    })),
    addOns: p.addOns.map((a: any) => ({
      id:          a.id,
      label:       a.label,
      price:       { amount: a.priceAmount, currency: a.priceCurrency as "NGN" | "USD" },
      description: a.description ?? undefined,
    })),
    socials: p.socials.map((s: any) => ({
      platform: s.platform as any,
      handle:   s.handle,
      url:      s.url,
    })),
  };
}

// ── Prisma include shape ──────────────────────────────────────────────────────
const packageInclude = {
  tier:     true,
  category: true,
  features: true,
  useCases: true,
  bonuses:  true,
  addOns:   true,
  socials:  true,
} as const;

// ── Public API ────────────────────────────────────────────────────────────────
export async function getAllPackages(): Promise<Package[]> {
  return withRetry(async () => {
    const rows = await db.package.findMany({
      include:  packageInclude,
      orderBy: { createdAt: "asc" },
    });
    return rows.map(mapPackage);
  });
}

export async function getPackageBySlug(slug: string): Promise<Package | null> {
  return withRetry(async () => {
    const row = await db.package.findUnique({
      where:   { slug },
      include: packageInclude,
    });
    return row ? mapPackage(row) : null;
  });
}

export async function getAllTiers(): Promise<Tier[]> {
  return withRetry(() =>
    db.tier.findMany({ orderBy: { order: "asc" } })
  );
}

export async function getAllCategories(): Promise<Category[]> {
  return withRetry(async () => {
    const rows = await db.category.findMany();
    return rows.map((c) => ({
      id:       c.id,
      label:    c.label,
      slug:     c.slug,
      parentId: c.parentId ?? undefined,
    }));
  });
}

export async function getGlobalAddOns(): Promise<AddOn[]> {
  return withRetry(async () => {
    const rows = await db.addOn.findMany({ where: { packageId: null } });
    return rows.map((a) => ({
      id:          a.id,
      label:       a.label,
      price:       { amount: a.priceAmount, currency: a.priceCurrency as "NGN" | "USD" },
      description: a.description ?? undefined,
    }));
  });
}

