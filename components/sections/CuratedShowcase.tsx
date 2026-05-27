import Image from "next/image";
import { Container } from "../ui/Container";
import { Button } from "../ui/Button";
import { Icon } from "../ui/Icon";
import { Chip } from "../ui/Chip";

/**
 * Magazine-style curation block.
 * Reuses the angled card-stack look from the original hero, but with
 * editorial copy and different chrome so it reads as a curated highlight
 * inside the page — not a second hero.
 */

const stackCards = [
  {
    title: "한남동 오모카세 코스 2인 시식",
    brand: "Omakase HANNAM",
    image:
      "https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?auto=format&fit=crop&w=600&q=70",
    tag: "프리미엄",
    deadline: "D-3",
  },
  {
    title: "비건 글로우 세럼 신제품 체험",
    brand: "MERRYBLOOM",
    image:
      "https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&w=600&q=70",
    tag: "인기",
    deadline: "D-5",
  },
  {
    title: "제주 풀빌라 1박 가족 체험",
    brand: "Stay Marée",
    image:
      "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=600&q=70",
    tag: "프리미엄",
    deadline: "D-7",
  },
];

export function CuratedShowcase() {
  return (
    <section className="relative overflow-hidden pt-20 md:pt-28">
      {/* decorative blob — kept subtle since this isn't the main hero */}
      <div
        aria-hidden
        className="pointer-events-none absolute top-12 right-[-160px] h-[420px] w-[420px] rounded-full bg-primary-container blur-3xl opacity-60 animate-drift"
      />

      <Container className="relative">
        <div className="grid lg:grid-cols-[1fr_1.05fr] gap-12 lg:gap-20 items-center">
          {/* ── Copy column */}
          <div className="flex flex-col gap-6">
            <Chip
              variant="suggestion"
              size="sm"
              leading={<Icon name="auto_awesome" size={14} filled />}
              className="self-start !text-[12px] tracking-[0.14em] uppercase"
            >
              This Week · Curation
            </Chip>

            <h2 className="text-[clamp(2rem,4.5vw,3.4rem)] font-extrabold leading-[1.1] tracking-[-0.02em] text-on-surface">
              에디터가 직접 다녀온
              <br />
              <span className="text-primary">이번 주 프리미엄 픽.</span>
            </h2>

            <p className="text-base md:text-[17px] text-on-surface-variant leading-relaxed max-w-md">
              경쟁률 평균 38:1. 한 끗 차이가 후기 품질을 가르는,
              에디터가 직접 보고 고른 캠페인 28건을 모았어요.
            </p>

            {/* quick facts */}
            <div className="grid grid-cols-3 gap-3 max-w-md pt-2">
              {[
                { v: "28", l: "추천 캠페인" },
                { v: "4.9", l: "에디터 점수" },
                { v: "1.2만", l: "이번 주 신청" },
              ].map((s) => (
                <div
                  key={s.l}
                  className="flex flex-col rounded-2xl bg-surface-low px-4 py-3"
                >
                  <span className="text-xl font-extrabold tracking-tight text-on-surface">
                    {s.v}
                  </span>
                  <span className="text-[11px] text-on-surface-variant">
                    {s.l}
                  </span>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap gap-3 pt-2">
              <Button
                size="lg"
                trailingIcon={<Icon name="arrow_outward" size={20} />}
              >
                프리미엄 캠페인 보기
              </Button>
              <Button
                variant="text"
                size="lg"
                trailingIcon={<Icon name="play_arrow" size={20} filled />}
              >
                큐레이션 영상
              </Button>
            </div>
          </div>

          {/* ── Image collage column (desktop only — too cramped on tablet) */}
          <div className="relative h-[480px] lg:h-[560px] hidden lg:block">
            {/* base card */}
            <div className="absolute right-0 top-8 w-[78%] h-[82%] rounded-3xl bg-surface-lowest shadow-elev-4 overflow-hidden rotate-[3deg]">
              <Image
                src={stackCards[0].image}
                alt={stackCards[0].title}
                fill
                sizes="(max-width: 1024px) 80vw, 480px"
                className="object-cover"
              />
              <div className="absolute inset-x-0 bottom-0 p-5 bg-gradient-to-t from-black/80 via-black/30 to-transparent text-white">
                <span className="inline-flex items-center h-6 px-2 rounded-full bg-primary text-[11px] font-bold text-on-primary uppercase tracking-wider">
                  {stackCards[0].tag}
                </span>
                <h3 className="mt-3 text-lg font-bold leading-snug">
                  {stackCards[0].title}
                </h3>
                <div className="mt-1.5 flex items-center justify-between text-xs">
                  <span className="opacity-90">{stackCards[0].brand}</span>
                  <span className="font-semibold">{stackCards[0].deadline}</span>
                </div>
              </div>
            </div>

            {/* offset card 1 */}
            <div className="absolute left-0 top-0 w-[55%] h-[42%] rounded-3xl bg-surface-lowest shadow-elev-3 overflow-hidden -rotate-[6deg]">
              <Image
                src={stackCards[1].image}
                alt={stackCards[1].title}
                fill
                sizes="(max-width: 1024px) 50vw, 320px"
                className="object-cover"
              />
              <div className="absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-black/75 via-black/20 to-transparent text-white">
                <span className="inline-flex items-center h-5 px-2 rounded-full bg-tertiary text-[10px] font-bold uppercase">
                  {stackCards[1].tag}
                </span>
                <h3 className="mt-1.5 text-sm font-bold leading-snug line-clamp-2">
                  {stackCards[1].title}
                </h3>
              </div>
            </div>

            {/* offset card 2 */}
            <div className="absolute left-4 bottom-2 w-[58%] h-[38%] rounded-3xl bg-surface-lowest shadow-elev-3 overflow-hidden rotate-[-2deg]">
              <Image
                src={stackCards[2].image}
                alt={stackCards[2].title}
                fill
                sizes="(max-width: 1024px) 50vw, 320px"
                className="object-cover"
              />
              <div className="absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-black/80 via-black/30 to-transparent text-white">
                <span className="inline-flex items-center h-5 px-2 rounded-full bg-secondary text-[10px] font-bold uppercase">
                  {stackCards[2].tag}
                </span>
                <h3 className="mt-1.5 text-sm font-bold leading-snug line-clamp-2">
                  {stackCards[2].title}
                </h3>
              </div>
            </div>

            {/* floating live pill */}
            <div className="absolute right-2 bottom-12 flex items-center gap-2.5 rounded-full bg-surface-lowest shadow-elev-4 pl-3 pr-4 py-2.5">
              <span className="relative flex h-2.5 w-2.5">
                <span className="absolute inset-0 rounded-full bg-error animate-soft-pulse" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-error" />
              </span>
              <div className="flex flex-col leading-tight">
                <span className="text-[10px] font-bold tracking-widest text-on-surface-variant uppercase">
                  Live
                </span>
                <span className="text-sm font-bold text-on-surface">
                  지금 모집 중 248
                </span>
              </div>
            </div>

            {/* floating stat tile */}
            <div className="absolute -left-2 top-[46%] flex items-center gap-3 rounded-2xl bg-surface-lowest shadow-elev-3 px-4 py-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-tertiary-container text-on-tertiary-container">
                <Icon name="trending_up" filled />
              </div>
              <div className="flex flex-col leading-tight">
                <span className="text-xs text-on-surface-variant">
                  이번 주 매칭
                </span>
                <span className="text-base font-bold text-on-surface">
                  3,128건
                </span>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
