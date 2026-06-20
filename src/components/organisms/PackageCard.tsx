"use client";
import Link from "next/link";
import Image from "next/image";
import { Package } from "@/types";
import { PriceBadge, TierBadge, HighlightBadge, Button } from "@/components/atoms";
import { FeatureList, SectionLabel } from "@/components/molecules";
import { useTheme } from "@/context/ThemeContext";
import { getRadiusClass, getCardClass } from "@/utils/theme";
import { cn } from "@/utils/cn";

interface PackageCardProps {
  pkg: Package;
  showImage?: boolean;
  showSubtitle?: boolean;
  className?: string;
}

export function PackageCard({ pkg, showImage = true, showSubtitle = true, className }: PackageCardProps) {
  const { theme } = useTheme();
  const radius = getRadiusClass(theme.borderRadius);
  const cardStyle = getCardClass(theme.cardStyle);

  return (
    <div className={cn(
      "relative flex flex-col transition-all hover:-translate-y-0.5",
      radius, cardStyle,
      pkg.isHighlighted && "ring-2",
      className
    )}
    style={pkg.isHighlighted ? { "--tw-ring-color": theme.primaryColor } as React.CSSProperties : {}}>

      {pkg.isHighlighted && (
        <div className="absolute -top-3 left-1/2 -translate-x-1/2">
          <HighlightBadge />
        </div>
      )}

      {showImage && pkg.images?.[0] && (
        <div className={cn("relative h-48 w-full overflow-hidden", `rounded-t-${theme.borderRadius}`)}>
          <Image src={pkg.images[0]} alt={pkg.title} fill className="object-cover" />
        </div>
      )}

      <div className="flex flex-col flex-1 p-5 gap-4">
        <div className="flex items-start justify-between gap-2">
          <div>
            <TierBadge tier={pkg.tier} />
            <h3 className="mt-1.5 font-semibold text-base leading-snug">{pkg.title}</h3>
            {showSubtitle && pkg.subtitle && (
              <p className="text-sm text-muted-foreground mt-0.5">{pkg.subtitle}</p>
            )}
          </div>
          <PriceBadge price={pkg.price} size="sm" className="shrink-0 text-right" />
        </div>

        <div>
          <SectionLabel label="What you get" />
          <FeatureList features={pkg.features.slice(0, 4)} showExcluded={false} />
        </div>

        <div className="mt-auto pt-2">
          <Link href={`/packages/${pkg.slug}`} className="block">
            <Button
              variant="outline"
              size="sm"
              className="w-full"
              style={{ borderColor: theme.primaryColor, color: theme.primaryColor } as React.CSSProperties}
            >
              See full details →
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}