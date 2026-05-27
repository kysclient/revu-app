import type { HTMLAttributes } from "react";
import { cn } from "@/lib/utils";

interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  tone?: "primary" | "secondary" | "tertiary" | "warning" | "success" | "neutral";
}

const tones = {
  primary: "bg-primary text-on-primary",
  secondary: "bg-secondary text-on-secondary",
  tertiary: "bg-tertiary text-on-tertiary",
  warning: "bg-warning text-white",
  success: "bg-success text-white",
  neutral: "bg-inverse-surface text-inverse-on-surface",
} as const;

export function Badge({
  tone = "primary",
  className,
  children,
  ...rest
}: BadgeProps) {
  return (
    <span
      {...rest}
      className={cn(
        "inline-flex h-5 items-center rounded-full px-2 text-[11px] font-semibold tracking-tight uppercase",
        tones[tone],
        className,
      )}
    >
      {children}
    </span>
  );
}
