import { Container } from "../ui/Container";
import { brands } from "@/lib/data/brands";

export function BrandMarquee() {
  // Repeat the list to make the marquee loop seamlessly.
  const row = [...brands, ...brands];

  return (
    <section className="pt-20 md:pt-28">
      <Container>
        <div className="flex flex-col items-center gap-3 text-center">
          <span className="text-xs font-semibold tracking-[0.18em] uppercase text-on-surface-variant">
            Trusted by 4,200+ Brands
          </span>
          <h2 className="text-2xl md:text-3xl font-bold tracking-tight">
            국내 4,200개 브랜드가 함께하고 있어요
          </h2>
        </div>

        <div className="relative mt-10 overflow-hidden">
          <div
            aria-hidden
            className="absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-surface to-transparent z-10"
          />
          <div
            aria-hidden
            className="absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-surface to-transparent z-10"
          />

          <ul className="flex gap-4 w-max animate-marquee">
            {row.map((b, i) => (
              <li
                key={`${b.id}-${i}`}
                className="flex items-center gap-3 h-14 px-5 rounded-2xl bg-surface-lowest shadow-elev-1 border border-outline-variant/40 shrink-0"
              >
                <span
                  className="flex h-8 w-8 items-center justify-center rounded-lg text-sm font-extrabold tracking-tight text-on-surface"
                  style={{ backgroundColor: b.tint }}
                >
                  {b.logoMark}
                </span>
                <span className="text-sm font-semibold tracking-tight text-on-surface whitespace-nowrap">
                  {b.name}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}
