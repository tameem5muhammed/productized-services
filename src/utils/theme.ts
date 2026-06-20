import { ThemeConfig } from "@/types";

export function getRadiusClass(radius: ThemeConfig["borderRadius"]) {
  return {
    none: "rounded-none",
    sm:   "rounded-sm",
    md:   "rounded-md",
    lg:   "rounded-xl",
    xl:   "rounded-2xl",
  }[radius ?? "lg"];
}

export function getCardClass(style: ThemeConfig["cardStyle"]) {
  return {
    flat:     "border border-border bg-card",
    shadow:   "border border-border bg-card shadow-lg",
    bordered: "border-2 border-border bg-card",
  }[style ?? "shadow"];
}