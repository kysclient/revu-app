/**
 * Domain types for the REVU demo.
 *
 * These mirror what we expect to receive from real sources later
 * (admin uploads, Naver Blog OpenAPI, Instagram Graph API). Keep the
 * surface narrow so swap-in is trivial.
 */

export type CampaignType = "visit" | "delivery" | "purchase" | "reporter";

export type CampaignBadge = "premium" | "popular" | "new" | "closing";

export type CategorySlug =
  | "food"
  | "beauty"
  | "fashion"
  | "living"
  | "digital"
  | "travel"
  | "culture"
  | "kids"
  | "pet"
  | "health";

export interface Category {
  slug: CategorySlug;
  label: string;
  icon: string; // Material Symbols ligature
  tint: string; // surface-container tint (hex)
}

export interface Campaign {
  id: string;
  title: string;
  brand: string;
  category: CategorySlug;
  type: CampaignType;
  image: string;
  location?: string;
  rewardLabel: string;
  rewardValue: number;
  applicants: number;
  recruits: number;
  deadlineDays: number; // D-n
  badge?: CampaignBadge;
}

export type ReviewSource = "naver" | "instagram" | "blog" | "youtube";

export interface Review {
  id: string;
  author: string;
  handle: string;
  avatar: string;
  source: ReviewSource;
  campaign: string;
  excerpt: string;
  image: string;
  likes: number;
  postedAt: string; // relative — "2일 전"
}

export interface Brand {
  id: string;
  name: string;
  logoMark: string; // single character / short mark
  tint: string;
}
