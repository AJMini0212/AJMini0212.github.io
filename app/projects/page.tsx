import type { Metadata } from "next";
import Link from "next/link";
import { ProjectDemo } from "@/components/ProjectDemo";
import { profile, projects } from "@/lib/content";

export const metadata: Metadata = { title: "프로젝트" };

export default function ProjectsPage() {
  return (
    <div className="wrap">
      <p className="kicker">프로젝트</p>
      <h1>맡은 일과 결과를 프로젝트마다 나눕니다.</h1>
      <p className="lede">
        목지키미는 브라우저 사이의 영상과 상태이고, Weather Style은 추천 API와 끊긴 외부 서비스입니다. 구조는 각 개발 내용에 있습니다.
      </p>
      <section className="section project-list">
        {projects.map((item) => (
          <article className="project-card" key={item.slug}>
            <div>
              <p className="meta">{item.team} · {item.role}</p>
              <h3>{item.name}</h3>
              <p className="summary">{item.summary}</p>
            </div>
            <div className="trio">
              <article>
                <h3>문제</h3>
                <p>{item.problem}</p>
              </article>
              <article>
                <h3>담당한 일</h3>
                <p>{item.did}</p>
              </article>
              <article>
                <h3>결과</h3>
                <p>{item.result}</p>
              </article>
            </div>
            <ul className="keywords">
              {item.stack.map((tech) => (
                <li key={tech}>{tech}</li>
              ))}
            </ul>
            <p className="card-links">
              <Link href={item.href}>개발 내용 보기</Link>
              <a href={item.repo}>GitHub</a>
              {"server" in item && item.server ? <a href={item.server}>서버 코드</a> : null}
              {item.slug === "mokjikimi" ? <a href={profile.live}>배포 사이트</a> : null}
            </p>
            <ProjectDemo project={item} variant="photos" />
          </article>
        ))}
      </section>
    </div>
  );
}
