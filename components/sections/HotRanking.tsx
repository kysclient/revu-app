import Image from "next/image";
import { Container } from "../ui/Container";
import { SectionHeader } from "../ui/SectionHeader";
import { Card } from "../ui/Card";
import { Icon } from "../ui/Icon";
import { Button } from "../ui/Button";
import { campaigns, liveRanking } from "@/lib/data/campaigns";
import { campaignTypeLabel, formatCount } from "@/lib/utils";

function changeIcon(change: "up" | "down" | "same") {
  if (change === "up")
    return (
      <Icon name="arrow_drop_up" size={20} className="text-success -my-1" />
    );
  if (change === "down")
    return (
      <Icon name="arrow_drop_down" size={20} className="text-error -my-1" />
    );
  return <span className="text-on-surface-variant text-xs">—</span>;
}

export function HotRanking() {
  const items = liveRanking
    .map((r) => ({ ...r, campaign: campaigns.find((c) => c.id === r.id)! }))
    .filter((r) => r.campaign);

  return (
    <section className="pt-20 md:pt-28">
      <Container>
        <div className="grid lg:grid-cols-[1.1fr_1fr] gap-10 lg:gap-14 items-start">
          {/* left: editorial */}
          <div className="relative rounded-3xl overflow-hidden bg-inverse-surface text-inverse-on-surface shadow-elev-3 min-h-[440px]">
            <Image
              src="https://images.unsplash.com/photo-1521119989659-a83eee488004?auto=format&fit=crop&w=1200&q=70"
              alt="에디터 추천"
              fill
              sizes="(max-width: 1024px) 100vw, 600px"
              className="object-cover opacity-50"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/40 to-transparent" />
            <div className="relative h-full flex flex-col justify-end p-6 md:p-10 gap-4 md:gap-5">
              <span className="inline-flex items-center gap-1.5 self-start h-7 px-3 rounded-full bg-white/15 backdrop-blur text-[12px] font-bold tracking-[0.18em] uppercase">
                <Icon name="auto_awesome" size={14} filled />
                Editor's Pick
              </span>
              <h3 className="text-2xl md:text-3xl font-bold leading-tight tracking-tight">
                이번 주, 에디터가 직접 다녀온
                <br />
                완성도 높은 캠페인 5선.
              </h3>
              <p className="text-sm md:text-base text-white/80 max-w-md leading-relaxed">
                현장 분위기, 후기 트렌드, 브랜드 스토리까지. 직접 다녀온
                에디터의 시선으로 추천하는 이번 주 캠페인을 모았어요.
              </p>
              <div>
                <Button
                  variant="elevated"
                  size="md"
                  trailingIcon={<Icon name="arrow_outward" size={18} />}
                >
                  특집 보러가기
                </Button>
              </div>
            </div>
          </div>

          {/* right: ranking list */}
          <div>
            <SectionHeader
              eyebrow="Realtime Ranking"
              title={
                <>
                  지금 가장 <span className="text-primary">뜨거운 캠페인</span>
                </>
              }
              description="최근 1시간 동안 가장 많이 조회되고 신청된 캠페인 랭킹이에요."
            />

            <Card variant="elevated" className="mt-8">
              <ul className="divide-y divide-outline-variant/60">
                {items.map(({ rank, change, campaign }) => (
                  <li key={campaign.id}>
                    <a
                      href="#"
                      className="flex items-center gap-4 p-4 md:p-5 hover:bg-surface-low transition-colors"
                    >
                      <div className="flex flex-col items-center w-7">
                        <span className="text-lg font-extrabold tracking-tight tabular-nums text-on-surface">
                          {rank}
                        </span>
                        {changeIcon(change)}
                      </div>
                      <span className="relative h-16 w-16 rounded-xl overflow-hidden shrink-0">
                        <Image
                          src={campaign.image}
                          alt={campaign.title}
                          fill
                          sizes="64px"
                          className="object-cover"
                        />
                      </span>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 text-xs text-on-surface-variant">
                          <span className="font-semibold text-primary">
                            {campaignTypeLabel(campaign.type)}
                          </span>
                          <span>·</span>
                          <span className="truncate">{campaign.brand}</span>
                        </div>
                        <h4 className="mt-1 font-semibold text-on-surface text-[15px] leading-snug line-clamp-1">
                          {campaign.title}
                        </h4>
                        <div className="mt-1 flex items-center gap-3 text-[11px] text-on-surface-variant">
                          <span className="inline-flex items-center gap-1">
                            <Icon name="visibility" size={13} />
                            {formatCount(campaign.applicants * 18)} 조회
                          </span>
                          <span className="inline-flex items-center gap-1">
                            <Icon name="person_add" size={13} />
                            {formatCount(campaign.applicants)} 지원
                          </span>
                        </div>
                      </div>
                      <Icon
                        name="chevron_right"
                        className="text-on-surface-variant"
                      />
                    </a>
                  </li>
                ))}
              </ul>
            </Card>
          </div>
        </div>
      </Container>
    </section>
  );
}
