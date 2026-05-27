import Image from "next/image";
import { Container } from "../ui/Container";
import { SectionHeader } from "../ui/SectionHeader";
import { Card } from "../ui/Card";
import { Icon } from "../ui/Icon";
import { Button } from "../ui/Button";
import { reviews } from "@/lib/data/reviews";
import { formatCount } from "@/lib/utils";
import type { ReviewSource } from "@/lib/types";

const sourceMeta: Record<
  ReviewSource,
  { label: string; icon: string; color: string }
> = {
  naver: { label: "네이버 블로그", icon: "edit_note", color: "#03C75A" },
  instagram: { label: "Instagram", icon: "photo_camera", color: "#E1306C" },
  blog: { label: "블로그", icon: "rss_feed", color: "#FF7A00" },
  youtube: { label: "YouTube", icon: "smart_display", color: "#FF0033" },
};

export function RecentReviews() {
  return (
    <section className="pt-20 md:pt-28">
      <Container>
        <SectionHeader
          eyebrow="Real Reviews"
          title={
            <>
              연결된 채널에서 올라온 <span className="text-primary">진짜 후기</span>
            </>
          }
          description="네이버 블로그·인스타그램·유튜브에 올라온 리뷰가 실시간으로 수집돼요. 모든 후기는 작성자가 직접 작성한 것입니다."
          action={
            <Button
              variant="text"
              size="sm"
              trailingIcon={<Icon name="arrow_outward" size={18} />}
            >
              모든 후기 보기
            </Button>
          }
        />

        <div className="mt-10 grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-6">
          {reviews.map((r) => {
            const s = sourceMeta[r.source];
            return (
              <Card key={r.id} interactive className="flex flex-col">
                <div className="relative aspect-[4/5] overflow-hidden">
                  <Image
                    src={r.image}
                    alt={r.campaign}
                    fill
                    sizes="(max-width: 1024px) 50vw, 320px"
                    className="object-cover transition-transform duration-500 hover:scale-[1.04]"
                  />
                  <span
                    className="absolute top-3 left-3 inline-flex items-center gap-1.5 h-7 px-2.5 rounded-full text-[11px] font-bold text-white shadow-elev-1"
                    style={{ backgroundColor: s.color }}
                  >
                    <Icon name={s.icon} size={14} filled />
                    {s.label}
                  </span>
                  <span className="absolute bottom-3 right-3 inline-flex items-center gap-1 h-7 px-2.5 rounded-full bg-black/55 backdrop-blur text-white text-xs font-semibold">
                    <Icon name="favorite" size={14} filled />
                    {formatCount(r.likes)}
                  </span>
                </div>
                <div className="p-4 flex flex-col gap-3">
                  <div className="flex items-center gap-2.5">
                    <span className="relative h-9 w-9 rounded-full overflow-hidden bg-surface-container shrink-0">
                      <Image
                        src={r.avatar}
                        alt={r.author}
                        fill
                        sizes="36px"
                        className="object-cover"
                      />
                    </span>
                    <div className="flex flex-col leading-tight min-w-0">
                      <span className="text-sm font-semibold text-on-surface truncate">
                        {r.author}
                      </span>
                      <span className="text-[11px] text-on-surface-variant truncate">
                        {r.handle} · {r.postedAt}
                      </span>
                    </div>
                  </div>
                  <p className="text-sm text-on-surface leading-relaxed line-clamp-3">
                    {r.excerpt}
                  </p>
                  <div className="pt-2 mt-auto border-t border-outline-variant/60 text-[11px] text-on-surface-variant">
                    캠페인 · {r.campaign}
                  </div>
                </div>
              </Card>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
