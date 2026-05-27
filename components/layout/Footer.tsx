import { Container } from "../ui/Container";
import { Icon } from "../ui/Icon";

const columns = [
  {
    title: "서비스",
    links: ["체험단", "기자단", "구매평", "프리미엄 캠페인", "리뷰어 채널"],
  },
  {
    title: "리뷰어",
    links: ["등급 안내", "활동 가이드", "포인트 정책", "커뮤니티", "공지사항"],
  },
  {
    title: "브랜드",
    links: ["캠페인 등록", "요금제", "성공 사례", "API 연동", "B2B 문의"],
  },
  {
    title: "회사",
    links: ["회사 소개", "채용", "보도자료", "이용약관", "개인정보처리방침"],
  },
];

const socials = [
  { icon: "language", label: "웹사이트" },
  { icon: "alternate_email", label: "X" },
  { icon: "photo_camera", label: "Instagram" },
  { icon: "smart_display", label: "YouTube" },
];

export function Footer() {
  return (
    <footer className="mt-32 bg-surface-low border-t border-outline-variant/60">
      <Container className="py-16">
        <div className="grid grid-cols-2 lg:grid-cols-6 gap-10">
          <div className="col-span-2 flex flex-col gap-5">
            <div className="flex items-center gap-2">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary">
                <Icon
                  name="bookmark"
                  size={20}
                  filled
                  className="text-on-primary"
                />
              </div>
              <span className="text-xl font-extrabold tracking-tight">
                LOGO
              </span>
            </div>
            <p className="text-sm text-on-surface-variant leading-relaxed max-w-xs">
              진짜 후기로 연결되는 라이프스타일 체험단 플랫폼.
              <br />
              브랜드와 리뷰어, 그 사이의 좋은 만남.
            </p>
            <div className="flex gap-2">
              {socials.map((s) => (
                <a
                  key={s.label}
                  href="#"
                  aria-label={s.label}
                  className="flex h-9 w-9 items-center justify-center rounded-full bg-surface-lowest border border-outline-variant text-on-surface-variant hover:text-primary hover:border-primary transition-colors"
                >
                  <Icon name={s.icon} size={18} />
                </a>
              ))}
            </div>
          </div>

          {columns.map((col) => (
            <div key={col.title}>
              <h3 className="text-sm font-bold tracking-tight text-on-surface mb-4">
                {col.title}
              </h3>
              <ul className="space-y-3">
                {col.links.map((l) => (
                  <li key={l}>
                    <a
                      href="#"
                      className="text-sm text-on-surface-variant hover:text-on-surface transition-colors"
                    >
                      {l}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 pt-8 border-t border-outline-variant/60 flex flex-col md:flex-row md:items-center md:justify-between gap-3">
          <p className="text-xs text-on-surface-variant">
            © 2026 LOGO Inc. All rights reserved. 사업자등록 000-00-00000 | 대표
            홍길동
          </p>
          <p className="text-xs text-on-surface-variant">
            서울특별시 강남구 테헤란로 000, 00층 · cs@logo.kr
          </p>
        </div>
      </Container>
    </footer>
  );
}
