import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Markdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { formatDate, getPost, getPosts } from "@/lib/posts";
import { site } from "@/content/site";
import { Crumbs } from "@/components/crumbs";
import Image from "next/image";
import { CtaBlock } from "@/components/blocks";
import { Container, Section, SectionHead } from "@/components/container";
import { PostCard } from "@/components/post-card";
import { Button } from "@/components/ds";
import { JsonLd } from "@/components/json-ld";
import { articleSchema, breadcrumbs, graph } from "@/lib/schema";

export const dynamicParams = false;

export function generateStaticParams() {
  const posts = getPosts();
  // Next.js со статическим экспортом требует хотя бы один путь — заглушка не попадает в sitemap
  return posts.length ? posts.map((p) => ({ slug: p.slug })) : [{ slug: "_" }];
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const p = getPost((await params).slug);
  if (!p) return { robots: { index: false } };
  return {
    title: { absolute: p.seoTitle ?? p.title },
    description: p.description,
    alternates: { canonical: `/blog/${p.slug}/` },
    openGraph: { type: "article", title: p.title, description: p.description, url: `${site.url}/blog/${p.slug}/`, publishedTime: p.date, modifiedTime: p.updated ?? p.date, images: [p.image ?? "/og.png"] },
  };
}

export default async function PostPage({ params }: { params: Promise<{ slug: string }> }) {
  const p = getPost((await params).slug);
  if (!p) notFound();
  const allPosts = getPosts();
  const idx = allPosts.findIndex((x) => x.slug === p.slug);
  const relatedPosts = allPosts.length > 1
    ? Array.from({ length: Math.min(3, allPosts.length - 1) }, (_, k) => allPosts[(idx + k + 1) % allPosts.length])
    : [];
  return (
    <>
      <JsonLd data={graph(articleSchema(p), breadcrumbs([{ name: "Главная", path: "/" }, { name: "Блог", path: "/blog/" }, { name: p.title, path: `/blog/${p.slug}/` }]))} />
      <article>
        <header className="page-hero border-b border-[var(--c-border)]">
          <div className="ds-wrap max-w-4xl page-intro">
            <Crumbs items={[{ name: "Главная", path: "/" }, { name: "Блог", path: "/blog/" }, { name: p.title }]} />
            <h1 className="ds-h1 mt-8">{p.title}</h1>
            <p className="ds-small mt-5">
              {site.name} · <time dateTime={p.date}>{formatDate(p.date)}</time>
              {p.updated && p.updated !== p.date && <> · обновлено <time dateTime={p.updated}>{formatDate(p.updated)}</time></>}
            </p>
          </div>
        </header>
        <div className="ds-wrap max-w-4xl page-section !pt-10">
          {p.image && <Image src={p.image} alt={p.imageAlt ?? p.title} width={1000} height={1500} className="mb-10 max-h-[560px] w-full object-cover" />}
          <div className="prose-site max-w-3xl">
            <Markdown remarkPlugins={[remarkGfm]}>{p.body}</Markdown>
          </div>
        </div>
      </article>
      <Section className="bg-card border-t border-[var(--c-border)]">
        <Container>
          <SectionHead eyebrow="экосистема eco-pro" title="Смотрите также на сайте" />
          <nav aria-label="Связанные разделы" className="flex flex-wrap justify-center gap-2">
            <Link href="/services/situation-center/" className="rounded-full border border-[var(--c-border-strong)] bg-white px-4 py-2 text-sm font-medium hover:border-[var(--c-brand)] hover:text-[var(--c-brand)]">Ситуационный центр</Link>
            <Link href="/services/video-analytics-ai/" className="rounded-full border border-[var(--c-border-strong)] bg-white px-4 py-2 text-sm font-medium hover:border-[var(--c-brand)] hover:text-[var(--c-brand)]">ИИ и видеоаналитика PRO-AI</Link>
            <Link href="/services/digital-checklists/" className="rounded-full border border-[var(--c-border-strong)] bg-white px-4 py-2 text-sm font-medium hover:border-[var(--c-brand)] hover:text-[var(--c-brand)]">Цифровые чек-листы PRO-INC</Link>
            <Link href="/industries/retail/" className="rounded-full border border-[var(--c-border-strong)] bg-white px-4 py-2 text-sm font-medium hover:border-[var(--c-brand)] hover:text-[var(--c-brand)]">Решения для розницы</Link>
            <Link href="/industries/horeca/" className="rounded-full border border-[var(--c-border-strong)] bg-white px-4 py-2 text-sm font-medium hover:border-[var(--c-brand)] hover:text-[var(--c-brand)]">Решения для HoReCa</Link>
            <Link href="/industries/manufacturing-logistics/" className="rounded-full border border-[var(--c-border-strong)] bg-white px-4 py-2 text-sm font-medium hover:border-[var(--c-brand)] hover:text-[var(--c-brand)]">Производство и логистика</Link>
            <Link href="/cases/" className="rounded-full border border-[var(--c-border-strong)] bg-white px-4 py-2 text-sm font-medium hover:border-[var(--c-brand)] hover:text-[var(--c-brand)]">Кейсы внедрения</Link>
            <Link href="/objects/" className="rounded-full border border-[var(--c-border-strong)] bg-white px-4 py-2 text-sm font-medium hover:border-[var(--c-brand)] hover:text-[var(--c-brand)]">Объекты и парки</Link>
            <Link href="/glossary/" className="rounded-full border border-[var(--c-border-strong)] bg-white px-4 py-2 text-sm font-medium hover:border-[var(--c-brand)] hover:text-[var(--c-brand)]">Глоссарий терминов</Link>
          </nav>
          {relatedPosts.length > 0 && (
            <div className="mt-14">
              <SectionHead eyebrow="читайте также" title="Другие статьи блога" />
              <div className="grid gap-4 md:grid-cols-3">
                {relatedPosts.map((rp) => <PostCard key={rp.slug} p={rp} />)}
              </div>
              <div className="mt-8 flex justify-center">
                <Button asChild variant="secondary"><Link href="/blog/">Все статьи блога</Link></Button>
              </div>
            </div>
          )}
        </Container>
      </Section>
      <CtaBlock />
    </>
  );
}
