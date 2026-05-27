import Image from "next/image";
import { Card } from "../ui/Card";
import { Icon } from "../ui/Icon";
import { IconButton } from "../ui/IconButton";
import { Chip } from "../ui/Chip";
import { campaignTypeLabel, formatCount, formatCurrency } from "@/lib/utils";
import type { Campaign } from "@/lib/types";

const badgeMap: Record<
  NonNullable<Campaign["badge"]>,
  { label: string; tone: string }
> = {
  premium: { label: "프리미엄", tone: "bg-primary text-on-primary" },
  popular: { label: "인기", tone: "bg-tertiary text-on-tertiary" },
  new: { label: "신규", tone: "bg-secondary text-on-secondary" },
  closing: { label: "마감임박", tone: "bg-warning text-white" },
};

export function CampaignCard({ campaign }: { campaign: Campaign }) {
  const progress = Math.min(
    100,
    Math.round((campaign.applicants / Math.max(campaign.recruits * 30, 1)) * 100),
  );

  return (
    <Card interactive className="flex flex-col group">
      <div className="relative aspect-[4/3] overflow-hidden">
        <Image
          src={campaign.image}
          alt={campaign.title}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 320px"
          className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
        />

        {/* top row over image */}
        <div className="absolute inset-x-0 top-0 p-3 flex items-start justify-between">
          {campaign.badge && (
            <span
              className={`inline-flex h-6 items-center px-2.5 rounded-full text-[11px] font-bold uppercase tracking-wider ${badgeMap[campaign.badge].tone}`}
            >
              {badgeMap[campaign.badge].label}
            </span>
          )}
          <IconButton
            icon="favorite"
            label="찜하기"
            size="sm"
            className="bg-white/80 backdrop-blur hover:bg-white text-on-surface ml-auto"
          />
        </div>

        {/* bottom deadline pill */}
        <div className="absolute left-3 bottom-3 inline-flex items-center gap-1 h-7 px-2.5 rounded-full bg-black/60 backdrop-blur text-white text-xs font-semibold">
          <Icon name="schedule" size={14} />D-{campaign.deadlineDays}
        </div>
      </div>

      <div className="flex flex-col gap-3 p-4 md:p-5">
        <div className="flex items-center gap-2 text-xs">
          <Chip size="sm" variant="filter" selected>
            {campaignTypeLabel(campaign.type)}
          </Chip>
          <span className="text-on-surface-variant truncate">
            {campaign.brand}
          </span>
        </div>

        <h3 className="font-bold text-on-surface text-[15px] leading-snug line-clamp-2 min-h-[2.6em]">
          {campaign.title}
        </h3>

        <div className="flex items-center gap-3 text-xs text-on-surface-variant">
          {campaign.location && (
            <span className="inline-flex items-center gap-1">
              <Icon name="place" size={14} />
              {campaign.location}
            </span>
          )}
          <span className="inline-flex items-center gap-1">
            <Icon name="redeem" size={14} />
            {campaign.rewardLabel}
          </span>
        </div>

        <div className="flex items-end justify-between pt-2 border-t border-outline-variant/60">
          <div className="flex flex-col">
            <span className="text-[11px] text-on-surface-variant">
              제공 혜택가
            </span>
            <span className="text-[17px] font-extrabold text-on-surface">
              {formatCurrency(campaign.rewardValue)}원
            </span>
          </div>
          <div className="text-right">
            <div className="text-[11px] text-on-surface-variant">
              지원 {formatCount(campaign.applicants)} · 모집 {campaign.recruits}
            </div>
            <div className="mt-1 h-1.5 w-28 bg-surface-container rounded-full overflow-hidden">
              <div
                className="h-full bg-primary rounded-full"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>
        </div>
      </div>
    </Card>
  );
}
