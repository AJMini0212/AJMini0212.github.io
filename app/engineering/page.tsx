import type { Metadata } from "next";
import Link from "next/link";
import { essays } from "@/lib/content";

export const metadata: Metadata = { title: "기술 판단" };

export default function EngineeringPage() {
  return (
    <div className="wrap">
      <p className="kicker">기술 판단</p>
      <h1>고른 이유만 따로 모았습니다.</h1>
      <p className="lede">
        프로젝트 페이지가 전체 이야기라면, 여기는 그 안에서 반복해서 설명하게 되는 설계 선택입니다.
      </p>
      <section className="section">
        <div className="cards">
          {essays.map((essay, index) => (
            <article className="card" key={essay.slug}>
              <p className="meta">0{index + 1}</p>
              <h3>{essay.title}</h3>
              <p>{essay.question}</p>
              <p style={{ marginTop: 14 }}>
                <Link href={`/engineering/${essay.slug}`}>설명 보기</Link>
              </p>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
