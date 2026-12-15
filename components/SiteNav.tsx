"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { nav, projects } from "@/lib/content";

export function SiteNav() {
  const path = usePathname();
  return (
    <nav className="nav" aria-label="주요 메뉴">
      {nav.map((item) => {
        const route = item.href.split("#")[0] || "/";
        const current = item.href === "/#projects"
          ? path.startsWith("/projects")
          : route === "/" ? false : path === route || path.startsWith(`${route}/`);
        if (item.href === "/#projects") {
          return (
            <div key={item.href} className="nav-drop">
              <Link href={item.href} aria-current={current ? "page" : undefined} aria-haspopup="true">
                {item.label}
              </Link>
              <div className="nav-menu" role="group" aria-label="개발 내용">
                {projects.map((project) => (
                  <Link key={project.slug} href={project.href} aria-current={path.startsWith(project.href) ? "page" : undefined}>
                    {project.name}
                  </Link>
                ))}
              </div>
            </div>
          );
        }
        return (
          <Link key={item.href} href={item.href} aria-current={current ? "page" : undefined}>
            {item.label}
          </Link>
        );
      })}
    </nav>
  );
}
