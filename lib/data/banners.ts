/**
 * Main hero swiper banners.
 *
 * Each slide is fully data-driven: eyebrow (small label), title (display
 * headline), subtitle (descriptive line), a CTA, an image, and an explicit
 * right-side background color so brand campaigns can ship their own canvas.
 *
 * Swap this static array for an admin-managed CMS feed when the dashboard
 * is ready — the shape is what the swiper renders, nothing else changes.
 */

export type HeroBannerTone = "light" | "dark";

export interface HeroBanner {
  id: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  cta: {
    label: string;
    href: string;
  };
  image: string;
  /** Solid background color rendered behind the right-side image. */
  bgColor: string;
  /** Optional accent dot color on the eyebrow chip. Defaults to primary. */
  accent?: string;
  /**
   * Slide tone — controls text/CTA color so it stays legible on any bg.
   * "light" = light text on dark slide, "dark" = dark text on light slide.
   */
  tone: HeroBannerTone;
}

export const heroBanners: HeroBanner[] = [
  {
    id: "hb-001",
    eyebrow: "이번 주 PREMIUM 캠페인",
    title: "한남동 오모카세\n2인 코스 시식 체험",
    subtitle:
      "셰프가 직접 잡는 제철 코스 10종. 후기 인플루언서 6명을 모집해요.",
    cta: { label: "지금 지원하기", href: "#" },
    image:
      "https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?auto=format&fit=crop&w=1100&q=70",
    bgColor: "#0E1A3D",
    accent: "#FF8A4C",
    tone: "light",
  },
  {
    id: "hb-002",
    eyebrow: "신규 오픈 · 뷰티 NEW",
    title: "비건 글로우 세럼\n신제품 단독 체험",
    subtitle:
      "출시 전 50명에게만 먼저. 단독 후기는 인스타·블로그 자동 연동돼요.",
    cta: { label: "신청하고 받기", href: "#" },
    image:
      "https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&w=1100&q=70",
    bgColor: "#DDE3FF",
    tone: "dark",
  },
  {
    id: "hb-003",
    eyebrow: "여름 시즌 기획전",
    title: "제주 풀빌라\n1박 2일 가족 체험",
    subtitle:
      "사진만 봐도 아이가 좋아할 풀빌라. 조식·웰컴드링크 모두 포함이에요.",
    cta: { label: "캠페인 보러가기", href: "#" },
    image:
      "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1100&q=70",
    bgColor: "#0091D5",
    accent: "#FFDBC7",
    tone: "light",
  },
  {
    id: "hb-004",
    eyebrow: "Tech 사전 리뷰",
    title: "AI 무선 이어버드\n출시 전 사전 리뷰단",
    subtitle:
      "정품 + 1년 워런티 포함. 리뷰 채널 운영자라면 우선 선정돼요.",
    cta: { label: "리뷰어 신청", href: "#" },
    image:
      "https://images.unsplash.com/photo-1606220588913-b3aacb4d2f46?auto=format&fit=crop&w=1100&q=70",
    bgColor: "#111418",
    accent: "#2A5BFF",
    tone: "light",
  },
];
