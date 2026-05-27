import type { HTMLAttributes } from "react";
import { cn } from "@/lib/utils";

export function Container({
  className,
  ...rest
}: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      {...rest}
      className={cn("mx-auto w-full max-w-[1240px] px-5 md:px-8", className)}
    />
  );
}
