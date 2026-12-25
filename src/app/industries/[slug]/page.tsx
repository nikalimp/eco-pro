import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { industries, industryBySlug } from "@/content/industries";
import { directionBySlug } from "@/content/directions";
import { casesByIndustry } from "@/content/cases";
import { facilityObjects } from "@/content/objects";
import { site } from "@/content/site";
import { Container, PageHero, Section, SectionHead } from "@/components/container";
import { CaseGrid, CtaBlock, DirectionCard } from "@/components/blocks";
import { FaqList } from "@/components/faq";
import { Button } from "@/components/ds";
import { JsonLd } from "@/components/json-ld";
import { breadcrumbs, faqSchema, graph, industrySchema } from "@/lib/schema";

export const dynamicParams = false;
export function generateStaticParams() {
  return industries.map((i) => ({ slug: i.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const i = industryBySlug((await params).slug);
  if (!i) return {};
  return {
    title: { absolute: i.metaTitle },
    description: i.metaDescription,
    alternates: { canonical: `/industries/${i.slug}/` },
    openGraph: { title: i.metaTitle, description: i.metaDescription, url: `${site.url}/industries/${i.slug}/`, images: ["/og.png"] },
  };
}

export default async function IndustryPage({ params }: { params: Promise<{ slug: string }> }) {
  const i = industryBySlug((await params).slug);
  if (!i) notFound();
  const path = `/industries/${i.slug}/`;
  const cs = casesByIndustry(i.slug);
  const ds = i.directions.map(directionBySlug).filter((x) => x !== undefined);

  const crumbs = [
    { name: "Главная", path: "/" },
    { name: "Отрасли", path: "/industries/" },
    { name: i.title, path },
  ];

  return (
    <>
      <JsonLd data={graph(industrySchema(i), faqSchema(i.faq), breadcrumbs(crumbs))} />

      <PageHero center eyebrow={i.label} title={i.h1} answer={i.answer}>
        <Button asChild size="lg" className="mt-9"><a href={site.cta.href}>{site.cta.label}</a></Button>
      </PageHero>

      <Section className="bg-card">
        <Container>
          <SectionHead eyebrow="задачи" title={<>Что контролируем</>} />
          <ul data-reveal className="grid gap-4 sm:grid-cols-2">
            {i.tasks.map((t) => (
              <li key={t} className="ds-tile ds-body flex gap-3 p-5 !text-[var(--c-text)]"><span className="mt-2.5 size-2 shrink-0 rounded-full bg-[var(--c-brand)]" aria-hidden="true" />{t}</li>
            ))}
          </ul>
        </Container>
      </Section>

      <Section>
        <Container>
          <SectionHead eyebrow="реализованные проекты" title={<>Кейсы отрасли</>} />
          <CaseGrid items={cs} />
        </Container>
      </Section>

      <Section className="bg-card">
        <Container>
          <SectionHead eyebrow="конфигурация" title={<>Какие направления работают</>} />
          <div data-reveal className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {ds.map((d) => <DirectionCard key={d.slug} d={d} />)}
          </div>
        </Container>
      </Section>

      {i.slug === "manufacturing-logistics" && (
        <Section className="bg-card">
          <Container>
            <SectionHead
              eyebrow="объекты и парки"
              title="Крупнейшие логистические и индустриальные парки"
              text="Справочник сценариев удалённого видеомониторинга для складов, распределительных центров и производственных площадок класса A в регионах России."
            />
            <div data-reveal className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {facilityObjects.map((o) => (
                <Link key={o.slug} href={`/objects/${o.slug}/`} className="ds-tile ds-tile-click group flex flex-col p-6">
                  <p className="ds-eyebrow">{o.city}</p>
                  <h3 className="ds-h5 mt-2 group-hover:text-[var(--c-brand)]">{o.shortName}</h3>
                  <p className="ds-small mt-2 flex-1">{o.classLabel} · {o.area}</p>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-[14px] font-medium group-hover:text-[var(--c-brand)]">
                    Открыть паспорт<ArrowRight className="size-4" aria-hidden="true" />
                  </span>
                </Link>
              ))}
            </div>
            <div className="mt-8 flex justify-center">
              <Button asChild variant="secondary"><Link href="/objects/">Все объекты на карте</Link></Button>
            </div>
          </Container>
        </Section>
      )}

      <Section>
        <Container className="max-w-4xl">
          <SectionHead title={<>Частые вопросы</>} />
          <FaqList items={i.faq} />
        </Container>
      </Section>

      <CtaBlock />
    </>
  );
}
