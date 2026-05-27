"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";
import { Container } from "../ui/Container";
import { IconButton } from "../ui/IconButton";
import { Button } from "../ui/Button";
import { Icon } from "../ui/Icon";
import { heroBanners, type HeroBanner } from "@/lib/data/banners";
import { cn } from "@/lib/utils";

interface SlideProps {
  banner: HeroBanner;
  priority?: boolean;
}

function Slide({ banner, priority = false }: SlideProps) {
  const isLight = banner.tone === "light";

  return (
    <article
      className="relative overflow-hidden rounded-[24px] md:rounded-[36px] shadow-elev-3"
      style={{ backgroundColor: banner.bgColor }}
    >
      {/* Mobile-only background image + dark gradient overlay */}
      <div className="absolute inset-0 md:hidden">
        <Image
          src={banner.image}
          alt=""
          fill
          priority={priority}
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/55 to-black/25" />
      </div>

      <div className="relative grid grid-cols-1 md:grid-cols-[1.05fr_1fr] min-h-[420px] md:min-h-[440px]">
        {/* ── Copy column */}
        <div
          className={cn(
            "relative z-10 flex flex-col gap-4 md:gap-5",
            "px-6 md:px-12 py-7 md:py-12",
            // Mobile: bottom-aligned over bg image. Desktop: vertically centered.
            "justify-end md:justify-center",
            // Mobile: always white text (sits on dark overlay).
            "text-white",
            // Desktop: tone-conditional.
            isLight ? "md:text-white" : "md:text-on-surface",
          )}
        >
          <span
            className={cn(
              "inline-flex items-center gap-1.5 self-start h-7 px-3 rounded-full text-[11px] md:text-[12px] font-bold tracking-[0.14em] uppercase",
              "bg-white/15 backdrop-blur",
              isLight ? "md:bg-white/15" : "md:bg-on-surface/10",
            )}
          >
            <span
              className="h-1.5 w-1.5 rounded-full"
              style={{ backgroundColor: banner.accent ?? "#FF8A4C" }}
            />
            {banner.eyebrow}
          </span>

          <h2 className="text-[clamp(1.6rem,4.5vw,3.1rem)] font-extrabold leading-[1.15] tracking-[-0.02em] whitespace-pre-line">
            {banner.title}
          </h2>

          <p
            className={cn(
              "text-[15px] md:text-[17px] leading-relaxed max-w-md",
              "text-white/85",
              isLight ? "md:text-white/85" : "md:text-on-surface-variant",
            )}
          >
            {banner.subtitle}
          </p>

          <div className="pt-1 md:pt-2">
            <Button
              variant={isLight ? "elevated" : "filled"}
              size="md"
              className="md:!h-14 md:!px-8 md:!text-base"
              trailingIcon={<Icon name="arrow_outward" size={18} />}
            >
              {banner.cta.label}
            </Button>
          </div>
        </div>

        {/* ── Image column — desktop only (mobile uses full-bleed bg image) */}
        <div className="relative hidden md:block">
          <Image
            src={banner.image}
            alt=""
            fill
            priority={priority}
            sizes="(max-width: 1024px) 50vw, 600px"
            className="object-cover"
          />
          {/* tonal gradient blend so the image fades into the slide bg */}
          <div
            aria-hidden
            className="absolute inset-0"
            style={{
              background: `linear-gradient(to right, ${banner.bgColor} 0%, transparent 32%)`,
            }}
          />
        </div>
      </div>
    </article>
  );
}

export function HeroSwiper() {
  const [emblaRef, emblaApi] = useEmblaCarousel(
    {
      loop: true,
      align: "center",
      duration: 28,
    },
    [Autoplay({ delay: 5500, stopOnInteraction: false })],
  );

  const [selected, setSelected] = useState(0);
  const [snaps, setSnaps] = useState<number[]>([]);

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setSelected(emblaApi.selectedScrollSnap());
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    setSnaps(emblaApi.scrollSnapList());
    onSelect();
    emblaApi.on("select", onSelect);
    emblaApi.on("reInit", onSelect);
  }, [emblaApi, onSelect]);

  const scrollTo = useCallback(
    (idx: number) => emblaApi?.scrollTo(idx),
    [emblaApi],
  );
  const scrollPrev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi]);
  const scrollNext = useCallback(() => emblaApi?.scrollNext(), [emblaApi]);

  return (
    // overflow-x-clip lets the arrows hang beyond the max-width on narrower
    // desktop viewports without triggering a horizontal page scrollbar.
    <section className="relative pt-6 md:pt-10 pb-2 md:pb-4 overflow-x-clip">
      <Container>
        <div className="relative">
          {/* Carousel viewport */}
          <div className="embla" ref={emblaRef}>
            <div className="embla__container -mx-1.5 md:-mx-3">
              {heroBanners.map((b, i) => (
                <div
                  key={b.id}
                  className="embla__slide px-1.5 md:px-3"
                  role="group"
                  aria-roledescription="slide"
                  aria-label={b.title.replace(/\n/g, " ")}
                >
                  <Slide banner={b} priority={i === 0} />
                </div>
              ))}
            </div>
          </div>

          {/* Arrows — sit fully outside the slide card on desktop.
              Negative offsets push them beyond the Container's max-width;
              the section's overflow-x-clip stops a horizontal scrollbar
              from appearing on narrower desktop viewports. */}
          <div className="hidden md:block">
            <IconButton
              icon="chevron_left"
              label="이전 배너"
              size="lg"
              onClick={scrollPrev}
              className="absolute -left-16 lg:-left-20 top-1/2 -translate-y-1/2 bg-surface-lowest shadow-elev-3 text-on-surface hover:bg-surface-low border border-outline-variant/60"
            />
            <IconButton
              icon="chevron_right"
              label="다음 배너"
              size="lg"
              onClick={scrollNext}
              className="absolute -right-16 lg:-right-20 top-1/2 -translate-y-1/2 bg-surface-lowest shadow-elev-3 text-on-surface hover:bg-surface-low border border-outline-variant/60"
            />
          </div>
        </div>

        {/* Controls bar — dots + counter + (mobile) arrows */}
        <div className="mt-4 md:mt-5 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            {snaps.map((_, i) => (
              <button
                key={i}
                type="button"
                aria-label={`${i + 1}번 배너로 이동`}
                aria-current={selected === i ? "true" : undefined}
                onClick={() => scrollTo(i)}
                className={cn(
                  "h-1.5 rounded-full transition-all duration-300",
                  selected === i
                    ? "w-8 bg-primary"
                    : "w-2 bg-outline-variant hover:bg-on-surface-variant",
                )}
              />
            ))}
          </div>

          <div className="flex items-center gap-3">
            <span className="text-sm tabular-nums text-on-surface-variant">
              <span className="font-bold text-on-surface">
                {String(selected + 1).padStart(2, "0")}
              </span>
              <span className="mx-1.5 text-outline-variant">/</span>
              {String(snaps.length).padStart(2, "0")}
            </span>
            <div className="flex md:hidden items-center gap-1.5">
              <IconButton
                icon="chevron_left"
                label="이전 배너"
                size="sm"
                onClick={scrollPrev}
              />
              <IconButton
                icon="chevron_right"
                label="다음 배너"
                size="sm"
                onClick={scrollNext}
              />
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
