import { PrismaClient } from "@prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";
import * as dotenv from "dotenv";

dotenv.config();

const adapter = new PrismaPg({
  connectionString: process.env.DATABASE_URL!,
});
const db = new PrismaClient({ adapter });

// ... rest of the seed file stays exactly the same

async function main() {
  console.log("🌱 Seeding...");

  // Clean existing data
  await db.social.deleteMany();
  await db.addOn.deleteMany();
  await db.bonus.deleteMany();
  await db.useCase.deleteMany();
  await db.feature.deleteMany();
  await db.package.deleteMany();
  await db.category.deleteMany();
  await db.tier.deleteMany();

  // Tiers
  const starter = await db.tier.create({
    data: { label: "Starter", color: "#6B7280", order: 1 }
  });
  const growth = await db.tier.create({
    data: { label: "Growth", color: "#7C3AED", order: 2 }
  });
  await db.tier.create({
    data: { label: "Enterprise", color: "#D97706", order: 3 }
  });

  // Categories
  const graphicDesign = await db.category.create({
    data: { label: "Graphic Design", slug: "graphic-design" }
  });
  const logoDesign = await db.category.create({
    data: { label: "Logo Design", slug: "logo-design", parentId: graphicDesign.id }
  });
  await db.category.create({
    data: { label: "Brand Identity", slug: "brand-identity", parentId: graphicDesign.id }
  });
  await db.category.create({
    data: { label: "Web Design", slug: "web-design" }
  });

  // Package 1 — Logo Starter
  await db.package.create({
    data: {
      slug:          "logo-design-starter",
      title:         "Logo Design — Starter",
      subtitle:      "A clean, professional logo to launch your brand",
      description:   "Perfect for new businesses who need a strong visual identity without the enterprise price tag.",
      priceAmount:   75000,
      priceCurrency: "NGN",
      tierId:        starter.id,
      categoryId:    logoDesign.id,
      features: {
        create: [
          { label: "2 logo concepts",       included: true,  order: 1 },
          { label: "2 revision rounds",      included: true,  order: 2 },
          { label: "PNG, SVG, PDF files",    included: true,  order: 3 },
          { label: "Black & white versions", included: true,  order: 4 },
          { label: "Brand style guide",      included: false, order: 5 },
          { label: "Social media kit",       included: false, order: 6 },
        ]
      },
      useCases: {
        create: [
          { label: "New business launching a brand",    order: 1 },
          { label: "Solopreneurs and freelancers",      order: 2 },
          { label: "Side projects needing an identity", order: 3 },
        ]
      },
      bonuses: {
        create: [
          { label: "Favicon version", valueAmount: 10000, valueCurrency: "NGN" }
        ]
      },
      socials: {
        create: [
          { platform: "whatsapp",  handle: "+234 800 000 0000", url: "https://wa.me/2348000000000" },
          { platform: "instagram", handle: "@youragency",        url: "https://instagram.com/youragency" },
        ]
      },
    }
  });

  // Package 2 — Logo Growth
  await db.package.create({
    data: {
      slug:          "logo-design-growth",
      title:         "Logo Design — Growth",
      subtitle:      "A complete brand identity system",
      description:   "Everything in Starter, plus a full brand system your team can use consistently across every touchpoint.",
      priceAmount:   150000,
      priceCurrency: "NGN",
      isHighlighted: true,
      tierId:        growth.id,
      categoryId:    logoDesign.id,
      features: {
        create: [
          { label: "4 logo concepts",        included: true, highlight: true, order: 1 },
          { label: "Unlimited revisions",    included: true, highlight: true, order: 2 },
          { label: "All file formats",       included: true,                  order: 3 },
          { label: "Black & white versions", included: true,                  order: 4 },
          { label: "Brand style guide",      included: true, highlight: true, order: 5 },
          { label: "Social media kit",       included: true,                  order: 6 },
        ]
      },
      useCases: {
        create: [
          { label: "Growing startups and SMEs",       order: 1 },
          { label: "Rebranding an existing business", order: 2 },
          { label: "Businesses building a team",      order: 3 },
        ]
      },
      bonuses: {
        create: [
          { label: "Business card design",     valueAmount: 30000, valueCurrency: "NGN" },
          { label: "Email signature template", valueAmount: 15000, valueCurrency: "NGN" },
        ]
      },
      socials: {
        create: [
          { platform: "whatsapp", handle: "+234 800 000 0000", url: "https://wa.me/2348000000000" },
        ]
      },
    }
  });

  // Global add-ons (not tied to a specific package)
  await db.addOn.createMany({
    data: [
      { label: "Extra revision round",  priceAmount: 15000, priceCurrency: "NGN" },
      { label: "Rush delivery (48hrs)", priceAmount: 25000, priceCurrency: "NGN" },
      { label: "Source files (AI/PSD)", priceAmount: 20000, priceCurrency: "NGN" },
    ]
  });

  console.log("✅ Seed complete");
}

main()
  .catch(e => { console.error(e); process.exit(1); })
  .finally(() => db.$disconnect());