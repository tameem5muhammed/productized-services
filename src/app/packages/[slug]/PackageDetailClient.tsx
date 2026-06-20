"use client";
import { Package, AddOn } from "@/types";
import { PriceBadge, TierBadge, Button, SocialLink } from "@/components/atoms";
import { FeatureList, BonusList, UseCaseList, SectionLabel } from "@/components/molecules";
import { AddOnsMenu, ShareableCard } from "@/components/organisms";
import { useDownload } from "@/hooks/useDownload";
import { Download, ArrowLeft } from "lucide-react";
import Link from "next/link";

interface Props {
  pkg: Package;
  globalAddOns: AddOn[];
}

export function PackageDetailClient({ pkg, globalAddOns }: Props) {
  const { ref, download } = useDownload(pkg.slug);

  return (
    <main className="max-w-4xl mx-auto px-4 py-12">
      {/* Top bar */}
      <div className="flex items-center justify-between mb-8">
        <Link href="/" className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors">
          <ArrowLeft size={15} /> Back to packages
        </Link>
        <Button variant="outline" size="sm" icon={<Download size={14} />} onClick={download}>
          Download card
        </Button>
      </div>

      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 mb-8">
        <div>
          <TierBadge tier={pkg.tier} />
          <h1 className="text-3xl font-bold mt-2">{pkg.title}</h1>
          {pkg.subtitle && (
            <p className="text-muted-foreground mt-1 text-lg">{pkg.subtitle}</p>
          )}
        </div>
        <PriceBadge price={pkg.price} size="lg" className="shrink-0" />
      </div>

      {/* Body */}
      <div className="grid md:grid-cols-3 gap-8">
        <div className="md:col-span-2 space-y-8">
          <section>
            <SectionLabel label="What you get" />
            <p className="text-sm text-muted-foreground mb-4">{pkg.description}</p>
            <FeatureList features={pkg.features} showExcluded />
          </section>
          {pkg.bonuses && pkg.bonuses.length > 0 && (
            <section>
              <SectionLabel label="Bonuses" />
              <BonusList bonuses={pkg.bonuses} />
            </section>
          )}
          <section>
            <SectionLabel label="Best for" />
            <UseCaseList useCases={pkg.useCases} />
          </section>
        </div>

        {/* Sidebar */}
        <div className="space-y-4">
          <div className="rounded-xl border bg-card p-5">
            <p className="text-sm font-medium mb-3">Ready to get started?</p>
            {pkg.socials?.map(s => (
              <SocialLink key={s.platform} social={s} className="block mb-2" />
            ))}
            <Button variant="primary" size="md" className="w-full mt-3">
              Get in touch
            </Button>
          </div>
          <AddOnsMenu addOns={pkg.addOns?.length ? pkg.addOns : globalAddOns} />
        </div>
      </div>

      {/* Shareable card */}
      <div className="mt-16">
        <p className="text-xs text-muted-foreground uppercase tracking-widest mb-4">
          Preview — shareable card
        </p>
        <div className="overflow-x-auto">
          <div data-shareable-wrapper>
            <div ref={ref} style={{ width: "640px" }}>
              <ShareableCard
                pkg={pkg}
                brandName="Your Agency"
                brandColor={pkg.tier.color ?? "#7C3AED"}
              />
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}