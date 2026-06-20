import { cn } from "@/utils/cn";

interface TagProps {
  label: string;
  variant?: "default" | "outline" | "solid";
  className?: string;
}

export function Tag({ label, variant = "default", className }: TagProps) {
  return (
    <span className={cn(
      "inline-flex items-center px-2 py-0.5 rounded text-xs font-medium",
      {
        "bg-muted text-muted-foreground": variant === "default",
        "border border-border text-foreground": variant === "outline",
        "bg-primary text-primary-foreground": variant === "solid",
      },
      className
    )}>
      {label}
    </span>
  );
}