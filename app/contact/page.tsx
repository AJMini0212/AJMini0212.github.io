import type { Metadata } from "next";
import { CopyEmail } from "@/components/CopyEmail";
import { profile, projects } from "@/lib/content";

export const metadata: Metadata = { title: "연락" };

export default function ContactPage() {
  return (
    <div className="wrap">
      <p className="kicker">연락</p>
      <h1>메일로 이어집니다.</h1>
      <p className="lede">
        <a href={`mailto:${profile.email}`}>{profile.email}</a>
      </p>
      <div className="row">
        <a className="btn" href={`mailto:${profile.email}`}>
          이메일 보내기
        </a>
        <CopyEmail email={profile.email} />
      </div>
      <section className="section cards">
        <article className="card">
          <p className="meta">목지키미</p>
          <h3>배포와 저장소</h3>
          <p className="card-links">
            <a href={profile.live}>mokjikimi.vercel.app</a>
            <a href={projects[0].repo}>GitHub</a>
          </p>
          <p style={{ marginTop: 10 }}>자세 인식은 hooks/usePostureDetection.ts, 필터는 lib/filters.ts입니다.</p>
        </article>
        <article className="card">
          <p className="meta">Weather Style</p>
          <h3>저장소</h3>
          <p className="card-links">
            <a href={projects[1].repo}>GitHub</a>
            <a href={projects[1].server}>서버 코드</a>
          </p>
          <p style={{ marginTop: 10 }}>앱은 flutter/weather_outfit_app/lib/main.dart, 서버는 WeatherStyle/main.py입니다.</p>
        </article>
      </section>
    </div>
  );
}
