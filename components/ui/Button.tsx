import type { ButtonHTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/utils";

type Variant = "filled" | "tonal" | "outlined" | "text" | "elevated";
type Size = "sm" | "md" | "lg";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  size?: Size;
  leadingIcon?: ReactNode;
  trailingIcon?: ReactNode;
  asPill?: boolean;
}

const base =
  "inline-flex items-center justify-center gap-2 font-medium tracking-tight " +
  "transition-all duration-200 ease-out disabled:opacity-50 disabled:cursor-not-allowed " +
  "active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2";

const sizeStyles: Record<Size, string> = {
  sm: "h-9 px-4 text-sm",
  md: "h-11 px-6 text-[15px]",
  lg: "h-14 px-8 text-base",
};

const variantStyles: Record<Variant, string> = {
  filled:
    "bg-primary text-on-primary shadow-elev-1 hover:shadow-elev-2 hover:brightness-[1.04]",
  tonal:
    "bg-primary-container text-on-primary-container hover:brightness-[0.97]",
  outlined:
    "border border-outline-variant text-on-surface hover:bg-surface-low",
  text: "text-primary hover:bg-primary-container/40",
  elevated:
    "bg-surface-lowest text-primary shadow-elev-2 hover:shadow-elev-3",
};

export function Button({
  variant = "filled",
  size = "md",
  asPill = true,
  className,
  children,
  leadingIcon,
  trailingIcon,
  ...rest
}: ButtonProps) {
  return (
    <button
      {...rest}
      className={cn(
        base,
        sizeStyles[size],
        variantStyles[variant],
        asPill ? "rounded-full" : "rounded-md",
        className,
      )}
    >
      {leadingIcon}
      <span>{children}</span>
      {trailingIcon}
    </button>
  );
}
