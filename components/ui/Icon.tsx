import { cn } from "@/lib/utils";

interface IconProps {
  name: string; // ligature, e.g. "search"
  className?: string;
  /** Optical size in px. Defaults to inherit-from-font-size. */
  size?: number;
  /** Filled style toggles FILL axis on Material Symbols. */
  filled?: boolean;
  weight?: 300 | 400 | 500 | 600 | 700;
}

/**
 * Thin wrapper around the Material Symbols Rounded variable font.
 * The font is loaded globally in globals.css.
 */
export function Icon({
  name,
  className,
  size,
  filled = false,
  weight = 400,
}: IconProps) {
  return (
    <span
      aria-hidden
      className={cn("material-symbols-rounded select-none", className)}
      style={{
        fontSize: size ? `${size}px` : undefined,
        fontVariationSettings: `'FILL' ${filled ? 1 : 0}, 'wght' ${weight}, 'GRAD' 0, 'opsz' ${
          size ?? 24
        }`,
      }}
    >
      {name}
    </span>
  );
}
