"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { SiteNav } from "@/components/SiteNav";
import { profile } from "@/lib/content";

export function SiteHeader() {
  const path = usePathname();
  const home = path === "/";
  return (
    <header className={home ? "topbar topbar-overlay" : "topbar"}>
      {home ? null : (
        <Link className="brand" href="/">
          <strong>{profile.name}</strong>
        </Link>
      )}
      <SiteNav />
    </header>
  );
}
