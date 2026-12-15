import type { Metadata } from "next";
import Link from "next/link";
import { essays, profile } from "@/lib/content";

export const metadata: Metadata = { title: "소개" };

const first = ["filter-and-video", "external-api-fallback"];

export default function AboutPage() {
  const picks = essays.filter((essay) => first.includes(essay.slug));
  return (
    <div className="wrap">
      <p className="kicker">소개</p>
      <h1>{profile.name}</h1>
      <p className="lede">
        신구대학교 소프트웨어 전공입니다. 캡스톤 팀 힘들조에서 목지키미의 자세 인식, 얼굴 필터, 스냅샷을 맡았고, Weather Style은 앱과 API를 구성했습니다.
      </p>
      <section className="section">
        <h2>먼저 보면 좋은 판단</h2>
        <div className="note-list">
          {picks.map((essay) => (
            <Link key={essay.slug} href={`/engineering/${essay.slug}`}>
              <strong>{essay.title}</strong>
              <span>{essay.question}</span>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
