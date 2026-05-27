import type { HTMLAttributes } from "react";
import { cn } from "@/lib/utils";

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  variant?: "elevated" | "filled" | "outlined";
  interactive?: boolean;
}

const variants = {
  elevated: "bg-surface-lowest shadow-elev-1 hover:shadow-elev-3",
  filled: "bg-surface-low",
  outlined: "bg-surface-lowest border border-outline-variant",
} as const;

export function Card({
  variant = "elevated",
  interactive = false,
  className,
  ...rest
}: CardProps) {
  return (
    <div
      {...rest}
      className={cn(
        "rounded-2xl overflow-hidden transition-all duration-300",
        variants[variant],
        interactive &&
          "cursor-pointer hover:-translate-y-1 hover:shadow-elev-4",
        className,
      )}
    />
  );
}
