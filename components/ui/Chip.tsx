import type { HTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/utils";

interface ChipProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: "assist" | "filter" | "suggestion" | "input";
  selected?: boolean;
  leading?: ReactNode;
  trailing?: ReactNode;
  size?: "sm" | "md";
}

const sizeStyles = {
  sm: "h-7 px-3 text-xs gap-1",
  md: "h-9 px-4 text-sm gap-1.5",
} as const;

export function Chip({
  variant = "assist",
  selected = false,
  size = "md",
  leading,
  trailing,
  className,
  children,
  ...rest
}: ChipProps) {
  const styles =
    variant === "filter" && selected
      ? "bg-secondary-container text-on-secondary-container border-transparent"
      : variant === "suggestion"
        ? "bg-primary-container text-on-primary-container border-transparent"
        : "bg-transparent text-on-surface-variant border-outline-variant hover:bg-surface-low";

  return (
    <span
      {...rest}
      className={cn(
        "inline-flex items-center rounded-full border font-medium tracking-tight whitespace-nowrap transition-colors",
        sizeStyles[size],
        styles,
        className,
      )}
    >
      {leading}
      {children}
      {trailing}
    </span>
  );
}
