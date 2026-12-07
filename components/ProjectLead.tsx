import { projects } from "@/lib/content";

type Project = (typeof projects)[number];

export function ProjectLead({ project }: { project: Project }) {
  return (
    <div className="lead-block">
      <dl className="project-meta">
        <div>
          <dt>형태</dt>
          <dd>{project.team}</dd>
        </div>
        <div>
          <dt>기간</dt>
          <dd>{project.period}</dd>
        </div>
        <div>
          <dt>역할</dt>
          <dd>{project.role}</dd>
        </div>
      </dl>
      <div className="trio">
        <article>
          <h3>문제</h3>
          <p>{project.problem}</p>
        </article>
        <article>
          <h3>담당한 일</h3>
          <p>{project.did}</p>
        </article>
        <article>
          <h3>결과</h3>
          <p>{project.result}</p>
        </article>
      </div>
      <ul className="keywords">
        {project.stack.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </div>
  );
}
