import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { essays } from "@/lib/content";

export function generateStaticParams() {
  return essays.map((essay) => ({ slug: essay.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const essay = essays.find((item) => item.slug === slug);
  return { title: essay?.title ?? "Engineering" };
}

export default async function EssayPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const essay = essays.find((item) => item.slug === slug);
  if (!essay) notFound();

  return (
    <div className="wrap">
      <p className="kicker">ENGINEERING</p>
      <h1>{essay.title}</h1>
      <p className="lede">{essay.question}</p>
      <section className="section steps">
        {essay.paragraphs.map((paragraph) => (
          <p key={paragraph.slice(0, 24)} style={{ margin: 0 }}>
            {paragraph}
          </p>
        ))}
      </section>
      <p>
        <Link href={essay.related.href}>{essay.related.label}</Link>
      </p>
    </div>
  );
}
