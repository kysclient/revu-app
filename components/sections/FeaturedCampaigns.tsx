import { Container } from "../ui/Container";
import { SectionHeader } from "../ui/SectionHeader";
import { Button } from "../ui/Button";
import { Chip } from "../ui/Chip";
import { Icon } from "../ui/Icon";
import { CampaignCard } from "./CampaignCard";
import { campaigns } from "@/lib/data/campaigns";

const filters = [
  { label: "전체", selected: true },
  { label: "방문형" },
  { label: "배송형" },
  { label: "기자단" },
  { label: "구매평" },
  { label: "프리미엄" },
];

export function FeaturedCampaigns() {
  return (
    <section className="pt-20 md:pt-28">
      <Container>
        <SectionHeader
          eyebrow="Now Open"
          title={
            <>
              지금 진행 중인 <span className="text-primary">추천 캠페인</span>
            </>
          }
          description="모집 중인 캠페인 중에서 마감이 임박하거나 인기가 많은 것들을 골라봤어요."
          action={
            <Button
              variant="text"
              size="sm"
              trailingIcon={<Icon name="arrow_outward" size={18} />}
            >
              전체 캠페인 보기
            </Button>
          }
        />

        {/* filter row */}
        <div className="mt-8 flex items-center gap-2 overflow-x-auto no-scrollbar -mx-5 px-5 md:mx-0 md:px-0">
          {filters.map((f) => (
            <Chip
              key={f.label}
              variant="filter"
              selected={!!f.selected}
              size="md"
              className="cursor-pointer"
            >
              {f.label}
            </Chip>
          ))}
        </div>

        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 md:gap-6">
          {campaigns.map((c) => (
            <CampaignCard key={c.id} campaign={c} />
          ))}
        </div>

        <div className="mt-12 flex justify-center">
          <Button
            variant="outlined"
            size="lg"
            trailingIcon={<Icon name="expand_more" size={20} />}
          >
            더 많은 캠페인 보기
          </Button>
        </div>
      </Container>
    </section>
  );
}
