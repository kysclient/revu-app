import { Container } from "../ui/Container";
import { SectionHeader } from "../ui/SectionHeader";
import { Icon } from "../ui/Icon";
import { Button } from "../ui/Button";
import { categories } from "@/lib/data/categories";

export function CategoryRail() {
  return (
    <section className="pt-20 md:pt-28">
      <Container>
        <SectionHeader
          eyebrow="Category"
          title={
            <>
              내 취향대로,{" "}
              <span className="text-primary">관심 카테고리부터.</span>
            </>
          }
          description="10가지 카테고리로 정리된 캠페인을 한눈에. 원하는 카테고리만 골라 알림을 받아보세요."
          action={
            <Button
              variant="text"
              size="sm"
              trailingIcon={<Icon name="arrow_outward" size={18} />}
            >
              전체 카테고리
            </Button>
          }
        />

        <div
          className={
            // Mobile: horizontal scroll rail with edge bleed.
            // md+: even 10-column grid.
            "mt-10 flex md:grid md:grid-cols-10 gap-3 md:gap-4 " +
            "overflow-x-auto md:overflow-visible no-scrollbar " +
            "-mx-5 px-5 md:mx-0 md:px-0 snap-x snap-mandatory md:snap-none"
          }
        >
          {categories.map((c) => (
            <a
              key={c.slug}
              href="#"
              className="group flex flex-col items-center gap-3 p-2.5 rounded-2xl transition-all hover:bg-surface-low shrink-0 snap-start w-[88px] md:w-auto"
            >
              <span
                className="flex h-[68px] w-[68px] md:h-[72px] md:w-[72px] items-center justify-center rounded-2xl transition-transform group-hover:-translate-y-1 group-hover:shadow-elev-2"
                style={{ backgroundColor: c.tint }}
              >
                <Icon
                  name={c.icon}
                  size={32}
                  filled
                  className="text-on-surface"
                />
              </span>
              <span className="text-sm font-semibold tracking-tight text-on-surface">
                {c.label}
              </span>
            </a>
          ))}
        </div>
      </Container>
    </section>
  );
}
