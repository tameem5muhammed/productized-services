import { Package } from "@/types";
import { PackageCard } from "./PackageCard";
import { cn } from "@/utils/cn";

interface PackageGridProps {
  packages: Package[];
  showImage?: boolean;
  showSubtitle?: boolean;
  className?: string;
}

export function PackageGrid({ packages, showImage, showSubtitle, className }: PackageGridProps) {
  if (packages.length === 0) {
    return (
      <div className="col-span-full text-center py-20 text-muted-foreground">
        No packages found for this filter.
      </div>
    );
  }

  return (
    <div className={cn(
      "grid gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3",
      className
    )}>
      {packages.map(pkg => (
        <PackageCard key={pkg.id} pkg={pkg} showImage={showImage} showSubtitle={showSubtitle} />
      ))}
    </div>
  );
}