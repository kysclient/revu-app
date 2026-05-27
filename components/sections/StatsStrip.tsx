import { Container } from "../ui/Container";
import { Icon } from "../ui/Icon";

const stats = [
  { icon: "groups", value: "200,000+", label: "활동 리뷰어" },
  { icon: "campaign", value: "18,500+", label: "누적 캠페인" },
  { icon: "storefront", value: "4,200+", label: "파트너 브랜드" },
  { icon: "star", value: "4.8 / 5", label: "평균 만족도", filled: true },
];

export function StatsStrip() {
  return (
    <section className="pt-10 md:pt-14">
      <Container>
        <div className="rounded-3xl bg-inverse-surface text-inverse-on-surface px-6 md:px-10 py-8 md:py-10 shadow-elev-2">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-4">
            {stats.map((s) => (
              <div key={s.label} className="flex items-center gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white/10">
                  <Icon name={s.icon} size={24} filled={s.filled} />
                </div>
                <div className="flex flex-col leading-tight">
                  <span className="text-2xl md:text-3xl font-extrabold tracking-tight">
                    {s.value}
                  </span>
                  <span className="text-xs md:text-sm text-inverse-on-surface/70">
                    {s.label}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
