import { Container } from "../ui/Container";
import { Icon } from "../ui/Icon";
import { IconButton } from "../ui/IconButton";
import { Button } from "../ui/Button";

const nav = [
  { label: "홈", href: "#" },
  { label: "체험단", href: "#" },
  { label: "기자단", href: "#" },
  { label: "구매평", href: "#" },
  { label: "리뷰어 채널", href: "#" },
  { label: "가이드", href: "#" },
];

export function Header() {
  return (
    <header className="sticky top-0 z-50 backdrop-blur-xl bg-surface/80 border-b border-outline-variant/60">
      <Container className="flex h-16 items-center gap-3 md:gap-6 lg:gap-8">
        {/* Logo */}
        <a href="#" className="flex items-center gap-2 shrink-0">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary shadow-elev-2">
            <Icon
              name="bookmark"
              size={20}
              filled
              className="text-on-primary"
            />
          </div>
          <span className="text-xl font-extrabold tracking-tight">LOGO</span>
        </a>

        {/* Primary nav */}
        <nav className="hidden lg:flex items-center gap-1">
          {nav.map((item, i) => (
            <a
              key={item.label}
              href={item.href}
              className={
                "px-3 py-2 rounded-full text-[15px] font-medium transition-colors " +
                (i === 0
                  ? "text-on-surface"
                  : "text-on-surface-variant hover:text-on-surface hover:bg-surface-low")
              }
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Search */}
        <div className="hidden md:flex flex-1 max-w-md ml-auto">
          <label className="group flex w-full items-center gap-2 h-11 rounded-full bg-surface-low px-4 transition-colors focus-within:bg-surface-high">
            <Icon
              name="search"
              size={20}
              className="text-on-surface-variant"
            />
            <input
              type="search"
              placeholder="브랜드, 카테고리, 지역으로 검색"
              className="flex-1 bg-transparent outline-none text-sm placeholder:text-on-surface-variant"
            />
            <kbd className="hidden lg:inline-flex items-center h-6 px-1.5 rounded text-[11px] font-medium text-on-surface-variant bg-surface-container border border-outline-variant/70">
              ⌘ K
            </kbd>
          </label>
        </div>

        {/* Actions */}
        <div className="flex items-center gap-2 ml-auto md:ml-0">
          <IconButton icon="search" label="검색" className="md:hidden" />
          <IconButton icon="notifications" label="알림" />
          <a
            href="#"
            className="hidden md:inline-flex items-center h-10 px-4 rounded-full text-sm font-medium text-on-surface-variant hover:bg-surface-low transition-colors"
          >
            로그인
          </a>
          <Button size="sm" className="hidden md:inline-flex">
            무료 가입
          </Button>
        </div>
      </Container>
    </header>
  );
}
