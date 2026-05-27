import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "REVU — 진짜 후기로 연결되는 체험단 플랫폼",
  description:
    "내가 좋아하는 브랜드를 가장 먼저 만나는 곳. 매일 새로 열리는 방문/배송/구매평 체험단을 한눈에 확인하세요.",
  metadataBase: new URL("https://revu.example.com"),
  openGraph: {
    title: "REVU — 진짜 후기로 연결되는 체험단 플랫폼",
    description:
      "20만 리뷰어와 4,200개 브랜드가 함께하는 가장 큰 체험단 커뮤니티.",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#2A5BFF",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ko" className="h-full antialiased">
      <head>
        {/* Preconnects for the two CDNs we pull web fonts from */}
        <link rel="preconnect" href="https://cdn.jsdelivr.net" crossOrigin="" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin=""
        />

        {/* Pretendard Variable — Korean-first variable font */}
        <link
          rel="stylesheet"
          href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable.css"
        />

        {/* Material Symbols Rounded — the icon font used everywhere */}
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Rounded:opsz,wght,FILL,GRAD@20..48,300..700,0..1,-25..200"
        />
      </head>
      <body className="min-h-full bg-surface text-on-surface font-sans flex flex-col">
        {children}
      </body>
    </html>
  );
}
