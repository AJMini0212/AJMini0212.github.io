import type { Metadata } from "next";
import { SiteHeader } from "@/components/SiteHeader";
import { profile } from "@/lib/content";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://ajmini0212.github.io"),
  title: {
    default: "안정민 · 포트폴리오",
    template: "%s · 안정민",
  },
  description: "신구대학교 소프트웨어 안정민의 포트폴리오. 목지키미의 자세 인식과 Weather Style의 추천 API를 설명합니다.",
  openGraph: {
    title: "안정민 · 포트폴리오",
    description: "신구대학교 소프트웨어 안정민의 포트폴리오. 목지키미의 자세 인식과 Weather Style의 추천 API를 설명합니다.",
    locale: "ko_KR",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ko">
      <head>
        <link
          rel="stylesheet"
          href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/static/pretendard.min.css"
        />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          href="https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;500&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <div className="shell">
          <a className="skip" href="#content">
            본문으로 건너뛰기
          </a>
          <SiteHeader />
          <main id="content">{children}</main>
          <footer className="site-footer">
            <span>© 2026 {profile.name}</span>
            <a href={`mailto:${profile.email}`}>{profile.email}</a>
          </footer>
        </div>
      </body>
    </html>
  );
}
