import type { ButtonHTMLAttributes } from "react";
import { cn } from "@/lib/utils";
import { Icon } from "./Icon";

interface IconButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  icon: string;
  label: string; // a11y
  variant?: "standard" | "filled" | "tonal" | "outlined";
  size?: "sm" | "md" | "lg";
  filled?: boolean;
}

const sizes = {
  sm: "h-9 w-9",
  md: "h-11 w-11",
  lg: "h-12 w-12",
} as const;

const iconSizes = { sm: 18, md: 22, lg: 24 } as const;

const variants = {
  standard: "text-on-surface-variant hover:bg-surface-high",
  filled: "bg-primary text-on-primary hover:brightness-[1.04] shadow-elev-1",
  tonal: "bg-primary-container text-on-primary-container hover:brightness-[0.97]",
  outlined: "border border-outline-variant text-on-surface hover:bg-surface-low",
} as const;

export function IconButton({
  icon,
  label,
  variant = "standard",
  size = "md",
  filled = false,
  className,
  ...rest
}: IconButtonProps) {
  return (
    <button
      {...rest}
      aria-label={label}
      className={cn(
        "rounded-full inline-flex items-center justify-center transition-all duration-200 active:scale-95",
        sizes[size],
        variants[variant],
        className,
      )}
    >
      <Icon name={icon} size={iconSizes[size]} filled={filled} />
    </button>
  );
}
