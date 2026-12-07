import Link from "next/link";
import { CopyEmail } from "@/components/CopyEmail";
import { ProjectDemo } from "@/components/ProjectDemo";
import { SkillTabs } from "@/components/SkillTabs";
import { essays, profile, projects } from "@/lib/content";

export default function HomePage() {
  return (
    <>
      <section className="hero-stage">
        <div className="hero-copy">
          <p className="roman">{profile.romanName}</p>
          <h1>{profile.name}</h1>
          <p className="role-line">{profile.role}</p>
          <p className="headline-en">{profile.headline}</p>
          <a className="text-link" href="#intro">
            소개로 이동
          </a>
        </div>
      </section>

      <div className="wrap home-body">
        <section className="home-section" id="intro">
          <h2>자세를 읽는 화면과, 실패해도 남는 추천을 만들었습니다.</h2>
          <p>
            캡스톤 목지키미에서는 거북목 판정, 얼굴 필터, 스냅샷을 맡았습니다. 날씨 스타일에서는 Flutter 앱과 FastAPI 추천 서버를 한 세트로 구성했습니다.
          </p>
          <p>
            자주 바뀌는 값은 화면에 두고, 같이 봐야 하는 상태만 저장합니다. 신구대학교 소프트웨어 전공이고, 목지키미는 팀 힘들조에서 만들었습니다.
          </p>
          <p>
            <Link className="text-link" href="/about">더 알아보기</Link>
          </p>
        </section>

        <section className="home-section" id="projects">
          <h2>프로젝트</h2>
          {projects.map((item) => (
            <article className="showcase" key={item.slug}>
              <div>
                <p className="meta">{item.period}</p>
                <h3>{item.name}</h3>
                <p className="showcase-line">{item.summary}</p>
                <p>{item.did}</p>
                <p className="card-links">
                  <Link href={item.href}>개발 내용 보기</Link>
                  <a href={item.repo}>GitHub</a>
                  {"server" in item && item.server ? <a href={item.server}>서버 코드</a> : null}
                  {item.slug === "mokjikimi" ? <a href={profile.live}>배포 사이트</a> : null}
                </p>
              </div>
              <ProjectDemo project={item} variant="photos" />
            </article>
          ))}
        </section>

        <section className="home-section" id="skills">
          <h2>기술</h2>
          <SkillTabs />
        </section>

        <section className="home-section" id="notes">
          <h2>기술 판단</h2>
          <div className="note-list">
            {essays.map((essay) => (
              <Link key={essay.slug} href={`/engineering/${essay.slug}`}>
                <strong>{essay.title}</strong>
                <span>{essay.question}</span>
              </Link>
            ))}
          </div>
        </section>

        <section className="home-section contact-band" id="contact">
          <h2>연락처</h2>
          <p className="contact-mail">
            <a href={`mailto:${profile.email}`}>{profile.email}</a>
          </p>
          <div className="row">
            <a className="text-link" href={`mailto:${profile.email}`}>이메일 보내기</a>
            <CopyEmail email={profile.email} />
            <a className="text-link" href={profile.github}>GitHub</a>
          </div>
        </section>
      </div>
    </>
  );
}
