import type { Campaign } from "../types";

/**
 * Demo campaigns. Image URLs use deterministic Unsplash seeds so the page
 * looks the same on every reload. When a real CMS / admin uploads exist,
 * just swap this array for a fetch from the backend.
 */
export const campaigns: Campaign[] = [
  {
    id: "c-001",
    title: "오모카세 코스 2인 시식 — 한남동 신규 오픈",
    brand: "Omakase HANNAM",
    category: "food",
    type: "visit",
    image:
      "https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?auto=format&fit=crop&w=900&q=70",
    location: "서울 용산구",
    rewardLabel: "2인 코스 + 음료",
    rewardValue: 220000,
    applicants: 342,
    recruits: 6,
    deadlineDays: 3,
    badge: "premium",
  },
  {
    id: "c-002",
    title: "비건 글로우 세럼 신제품 체험",
    brand: "MERRYBLOOM",
    category: "beauty",
    type: "delivery",
    image:
      "https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&w=900&q=70",
    rewardLabel: "정품 본품 + 샘플 키트",
    rewardValue: 78000,
    applicants: 1284,
    recruits: 50,
    deadlineDays: 5,
    badge: "popular",
  },
  {
    id: "c-003",
    title: "AI 무선 이어버드 신제품 사전 리뷰",
    brand: "Northwave Audio",
    category: "digital",
    type: "delivery",
    image:
      "https://images.unsplash.com/photo-1606220588913-b3aacb4d2f46?auto=format&fit=crop&w=900&q=70",
    rewardLabel: "정품 + 1년 워런티",
    rewardValue: 249000,
    applicants: 2189,
    recruits: 20,
    deadlineDays: 2,
    badge: "closing",
  },
  {
    id: "c-004",
    title: "제주 풀빌라 1박 2일 가족 체험",
    brand: "Stay Marée",
    category: "travel",
    type: "visit",
    image:
      "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=900&q=70",
    location: "제주 서귀포",
    rewardLabel: "풀빌라 1박 + 조식",
    rewardValue: 420000,
    applicants: 982,
    recruits: 3,
    deadlineDays: 7,
    badge: "premium",
  },
  {
    id: "c-005",
    title: "유기농 베이비 로션 데일리 케어",
    brand: "BebéNoir",
    category: "kids",
    type: "delivery",
    image:
      "https://images.unsplash.com/photo-1555252333-9f8e92e65df9?auto=format&fit=crop&w=900&q=70",
    rewardLabel: "본품 2종 세트",
    rewardValue: 56000,
    applicants: 421,
    recruits: 40,
    deadlineDays: 6,
  },
  {
    id: "c-006",
    title: "북유럽 모듈 소파 홈스타일링",
    brand: "Nordform",
    category: "living",
    type: "visit",
    image:
      "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=900&q=70",
    location: "서울 강남",
    rewardLabel: "쇼룸 1:1 컨설팅",
    rewardValue: 150000,
    applicants: 207,
    recruits: 8,
    deadlineDays: 4,
    badge: "new",
  },
  {
    id: "c-007",
    title: "강아지 수제 간식 정기 구독 30일",
    brand: "Munchpaw",
    category: "pet",
    type: "delivery",
    image:
      "https://images.unsplash.com/photo-1601758125946-6ec2ef64daf8?auto=format&fit=crop&w=900&q=70",
    rewardLabel: "한 달 구독권",
    rewardValue: 65000,
    applicants: 612,
    recruits: 30,
    deadlineDays: 9,
  },
  {
    id: "c-008",
    title: "프리미엄 헤어 살롱 컬러 시술",
    brand: "Salon LUM",
    category: "beauty",
    type: "visit",
    image:
      "https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=900&q=70",
    location: "서울 성수",
    rewardLabel: "컬러 + 클리닉",
    rewardValue: 180000,
    applicants: 738,
    recruits: 5,
    deadlineDays: 1,
    badge: "closing",
  },
];

export const liveRanking = [
  { rank: 1, id: "c-003", change: "up" as const },
  { rank: 2, id: "c-002", change: "same" as const },
  { rank: 3, id: "c-001", change: "up" as const },
  { rank: 4, id: "c-008", change: "down" as const },
  { rank: 5, id: "c-004", change: "up" as const },
];
