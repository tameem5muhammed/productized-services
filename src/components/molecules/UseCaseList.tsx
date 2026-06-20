import { UseCase } from "@/types";
import { cn } from "@/utils/cn";
import { Users } from "lucide-react";

interface UseCaseListProps {
  useCases: UseCase[];
  className?: string;
}

export function UseCaseList({ useCases, className }: UseCaseListProps) {
  return (
    <ul className={cn("space-y-1.5", className)}>
      {useCases.map(uc => (
        <li key={uc.id} className="flex items-start gap-2 text-sm text-muted-foreground">
          <Users size={14} className="mt-0.5 shrink-0" />
          <span>{uc.label}</span>
        </li>
      ))}
    </ul>
  );
}