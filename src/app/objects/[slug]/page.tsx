import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { facilityObjects, objectBySlug } from "@/content/objects";
import { directions } from "@/content/directions";
import { cases } from "@/content/cases";
import { site } from "@/content/site";
import { Container, PageHero, Section, SectionHead } from "@/components/container";
import { Crumbs } from "@/components/crumbs";
import { CaseGrid, CtaBlock, DirectionCard } from "@/components/blocks";
import { FaqList } from "@/components/faq";
import { ObjectsMap } from "@/components/objects-map";
import { Button } from "@/components/ds";
import { JsonLd } from "@/components/json-ld";
import { breadcrumbs, faqSchema, graph, objectSchema } from "@/lib/schema";

export const dynamicParams = false;
export function generateStaticParams() {
  return facilityObjects.map((o) => ({ slug: o.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const o = objectBySlug((await params).slug);
  if (!o) return {};
  return {
    title: o.metaTitle,
    description: o.metaDescription,
    alternates: { canonical: `/objects/${o.slug}/` },
    openGraph: {
      title: `${o.metaTitle} — ${site.name}`,
      description: o.metaDescription,
      url: `${site.url}/objects/${o.slug}/`,
      images: ["/og.png"],
    },
  };
}

export default async function ObjectDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const o = objectBySlug((await params).slug);
  if (!o) notFound();

  const path = `/objects/${o.slug}/`;
  const crumbs = [
    { name: "Главная", path: "/" },
    { name: "Объекты и парки", path: "/objects/" },
    { name: o.shortName, path },
  ];

  const relDirections = o.directions
    .map((s) => directions.find((d) => d.slug === s))
    .filter((x) => x !== undefined);
  const relCases = o.cases
    .map((id) => cases.find((c) => c.id === id))
    .filter((x) => x !== undefined);
  const otherObjects = facilityObjects.filter((x) => x.slug !== o.slug);

  return (
    <>
      <JsonLd data={graph(...objectSchema(o), faqSchema(o.faq), breadcrumbs(crumbs))} />

      <PageHero
        crumbs={<Crumbs items={[crumbs[0], crumbs[1], { name: o.shortName }]} />}
        eyebrow={`${o.kindLabel} · ${o.city}`}
        title={o.h1}
        answer={o.answer}
      >
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Button asChild size="lg">
            <a href={site.cta.href}>Обсудить пилот на объекте</a>
          </Button>
          <Button asChild variant="secondary" size="lg">
            <Link href="/industries/manufacturing-logistics/">Решения для логистики и производства</Link>
          </Button>
        </div>
      </PageHero>

      <Section className="bg-card">
        <Container>
          <SectionHead
            eyebrow="открытые характеристики"
            title={`Паспорт площадки: ${o.shortName}`}
            text="Базовые параметры объекта из открытых источников, которые влияют на архитектуру контроля и видеонаблюдения."
          />
          <dl className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {o.facts.map(([k, v]) => (
              <div key={k} className="ds-tile p-6">
                <dt className="ds-label">{k}</dt>
                <dd className="ds-h5 mt-2">{v}</dd>
              </div>
            ))}
          </dl>
        </Container>
      </Section>

      <Section>
        <Container className="max-w-4xl">
          <div className="divide-y divide-[var(--c-border)] border-y border-[var(--c-border)]">
            {o.sections.map((s, idx) => (
              <div key={s.h2} className="py-10">
                <p className="ds-index">{String(idx + 1).padStart(2, "0")}</p>
                <h2 className="ds-h3 mt-3">{s.h2}</h2>
                <p className="ds-body mt-4 !text-[var(--c-text)]">{s.text}</p>
                {s.items && (
                  <ul className="mt-5 space-y-3 border-t border-[var(--c-border)] pt-5">
                    {s.items.map((it) => (
                      <li key={it} className="ds-small flex gap-3 !text-[var(--c-text)]">
                        <span className="mt-2 size-1.5 shrink-0 bg-[var(--c-brand)]" aria-hidden="true" />
                        <span>{it}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </div>
        </Container>
      </Section>

      <Section className="bg-card">
        <Container>
          <SectionHead
            eyebrow="расположение"
            title="Площадка на карте объектов"
            text="Ситуационный центр подключается удалённо: объекты в разных регионах работают в одном контуре отчётности."
          />
          <ObjectsMap activeSlug={o.slug} />
        </Container>
      </Section>

      {relDirections.length > 0 && (
        <Section>
          <Container>
            <SectionHead
              eyebrow="направления экосистемы"
              title="Какие модули решают задачи на этой площадке"
            />
            <div data-reveal className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
              {relDirections.map((d) => (
                <DirectionCard key={d.slug} d={d} />
              ))}
            </div>
          </Container>
        </Section>
      )}

      {relCases.length > 0 && (
        <Section className="bg-card">
          <Container>
            <SectionHead
              eyebrow="практика"
              title="Кейсы ECO-PRO в логистике и на производстве"
              text="Реальные результаты внедрения ситуационного центра и видеоаналитики на складах, в распределительных центрах и цехах."
            />
            <CaseGrid items={relCases} />
          </Container>
        </Section>
      )}

      <Section>
        <Container className="max-w-3xl">
          <SectionHead eyebrow="вопросы" title="Частые вопросы по подключению" />
          <FaqList items={o.faq} />
        </Container>
      </Section>

      <Section className="bg-card border-t border-[var(--c-border)]">
        <Container>
          <div className="grid gap-10 lg:grid-cols-2">
            <div>
              <p className="ds-eyebrow">другие площадки</p>
              <h2 className="ds-h3 mt-3">Логистические и индустриальные парки</h2>
              <ul className="mt-6 divide-y divide-[var(--c-border)] border-y border-[var(--c-border)]">
                {otherObjects.map((x) => (
                  <li key={x.slug}>
                    <Link
                      href={`/objects/${x.slug}/`}
                      className="flex items-center justify-between gap-4 py-4 hover:text-[var(--c-brand)]"
                    >
                      <span className="font-medium">{x.name}</span>
                      <span className="ds-small shrink-0">{x.city}</span>
                    </Link>
                  </li>
                ))}
              </ul>
              <Link
                href="/objects/"
                className="mt-6 inline-flex items-center gap-2 text-[15px] font-medium text-[var(--c-brand)] hover:underline"
              >
                Все площадки на карте
                <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
            </div>
            <div>
              <p className="ds-eyebrow">источники открытых фактов</p>
              <h2 className="ds-h3 mt-3">Откуда взяты параметры объекта</h2>
              <ul className="mt-6 divide-y divide-[var(--c-border)] border-y border-[var(--c-border)]">
                {o.sources.map((s) => (
                  <li key={s.url} className="py-4">
                    <a
                      href={s.url}
                      target="_blank"
                      rel="nofollow noopener"
                      className="ds-link text-[15px]"
                    >
                      {s.label}
                    </a>
                  </li>
                ))}
              </ul>
              <p className="ds-small mt-5">
                Характеристики площадки собраны из открытых источников. Страница носит справочный характер: мы не утверждаем о наличии договора с управляющей компанией парка и подключаем к ситуационному центру системы арендаторов и собственников по запросу.
              </p>
            </div>
          </div>
        </Container>
      </Section>

      <CtaBlock
        eyebrow="пилот за 60 дней"
        title={`Запустите контроль на объекте в «${o.shortName}»`}
        text="Согласуем чек-лист, подключимся к действующим камерам без капитальных затрат и покажем реальную картину процессов за 60 дней."
      />
    </>
  );
}
