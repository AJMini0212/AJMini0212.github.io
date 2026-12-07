"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { nav } from "@/lib/content";

export function SiteNav() {
  const path = usePathname();
  return (
    <nav className="nav" aria-label="주요 메뉴">
      {nav.map((item) => {
        const route = item.href.split("#")[0] || "/";
        const current = route === "/" ? false : path === route || path.startsWith(`${route}/`);
        return (
          <Link key={item.href} href={item.href} aria-current={current ? "page" : undefined}>
            {item.label}
          </Link>
        );
      })}
    </nav>
  );
}
