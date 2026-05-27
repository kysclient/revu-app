import type { Review } from "../types";

export const reviews: Review[] = [
  {
    id: "r-001",
    author: "지은의 데일리",
    handle: "@jieun.daily",
    avatar:
      "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=160&q=70",
    source: "naver",
    campaign: "MERRYBLOOM 비건 글로우 세럼",
    excerpt:
      "한 번만 발라도 광이 살아나는 느낌. 끈적임 없이 흡수가 빨라서 메이크업 전에도 부담 없어요.",
    image:
      "https://images.unsplash.com/photo-1571781926291-c477ebfd024b?auto=format&fit=crop&w=900&q=70",
    likes: 1284,
    postedAt: "2일 전",
  },
  {
    id: "r-002",
    author: "minjun.eats",
    handle: "@minjun.eats",
    avatar:
      "https://images.unsplash.com/photo-1633332755192-727a05c4013d?auto=format&fit=crop&w=160&q=70",
    source: "instagram",
    campaign: "Omakase HANNAM",
    excerpt: "코스 구성이 진짜 알차요. 사진 욕심나는 비주얼은 덤.",
    image:
      "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=900&q=70",
    likes: 928,
    postedAt: "3일 전",
  },
  {
    id: "r-003",
    author: "soyeon log",
    handle: "@soyeon.log",
    avatar:
      "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=160&q=70",
    source: "blog",
    campaign: "Stay Marée 제주 풀빌라",
    excerpt:
      "아이와 함께해도 부담 없는 동선. 조식 퀄리티가 호텔급이라 또 가고 싶어요.",
    image:
      "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=900&q=70",
    likes: 712,
    postedAt: "5일 전",
  },
  {
    id: "r-004",
    author: "테크리뷰 노트",
    handle: "@tech.note",
    avatar:
      "https://images.unsplash.com/photo-1607746882042-944635dfe10e?auto=format&fit=crop&w=160&q=70",
    source: "youtube",
    campaign: "Northwave AI 이어버드",
    excerpt:
      "ANC 성능이 동급 최고. 통화 품질도 깔끔하고 케이스 마감이 예사롭지 않네요.",
    image:
      "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?auto=format&fit=crop&w=900&q=70",
    likes: 2104,
    postedAt: "1일 전",
  },
];
