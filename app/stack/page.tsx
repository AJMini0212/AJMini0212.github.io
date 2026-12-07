import type { Metadata } from "next";
import { SkillTabs } from "@/components/SkillTabs";
import { stack } from "@/lib/content";

export const metadata: Metadata = { title: "기술" };

export default function StackPage() {
  return (
    <div className="wrap">
      <p className="kicker">기술</p>
      <h1>써 본 곳과 고른 이유를 같이 적습니다.</h1>
      <p className="lede">
        로고 나열 대신 적용한 위치와 고른 이유를 붙였습니다. 계획만 있고 코드에 연결되지 않은 OpenAI 봇과 Realtime Database는 목록에 넣지 않았습니다.
      </p>
      <section className="section">
        <SkillTabs />
      </section>
      <section className="section stack">
        {stack.map((item) => (
          <article key={item.name}>
            <p className="meta">{item.group}</p>
            <h3>{item.name}</h3>
            <p>{item.where}</p>
            <p style={{ marginTop: 8 }}>{item.why}</p>
          </article>
        ))}
      </section>
    </div>
  );
}
