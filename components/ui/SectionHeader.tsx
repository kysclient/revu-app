import type { ReactNode } from "react";
import { Icon } from "./Icon";
import { cn } from "@/lib/utils";

interface SectionHeaderProps {
  eyebrow?: string;
  title: ReactNode;
  description?: ReactNode;
  action?: ReactNode;
  align?: "left" | "center";
  className?: string;
}

export function SectionHeader({
  eyebrow,
  title,
  description,
  action,
  align = "left",
  className,
}: SectionHeaderProps) {
  return (
    <div
      className={cn(
        "flex flex-col gap-4 md:flex-row md:items-end md:justify-between",
        align === "center" && "md:flex-col md:items-center md:text-center",
        className,
      )}
    >
      <div
        className={cn(
          "flex flex-col gap-3",
          align === "center" && "items-center text-center",
        )}
      >
        {eyebrow && (
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-[0.18em] uppercase text-primary">
            <Icon name="bolt" size={14} filled />
            {eyebrow}
          </span>
        )}
        <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-on-surface leading-[1.15]">
          {title}
        </h2>
        {description && (
          <p className="text-on-surface-variant text-base md:text-[17px] max-w-2xl leading-relaxed">
            {description}
          </p>
        )}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}
