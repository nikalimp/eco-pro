import type { Metadata } from "next";
import Link from "next/link";
import { directions } from "@/content/directions";
import { industries } from "@/content/industries";
import { Container, Section, SectionHead } from "@/components/container";
import { CtaBlock, DirectionCard, IndustryCard } from "@/components/blocks";
import { Button } from "@/components/ds";
import { JsonLd } from "@/components/json-ld";
import { graph, itemList } from "@/lib/schema";

export const metadata: Metadata = {
  title: "Направления экосистемы PRO: СЦ, ИИ, аналитика",
  description:
    "Пять направлений экосистемы ECO-PRO: ситуационный центр (Центр Правды), ИИ PRO-AI, платформы PRO-INC, аналитика PRO-DATA и системы безопасности PRO-TECHNO.",
  alternates: { canonical: "/services/" },
};

export default function Directions() {
  return (
    <>
      <JsonLd data={graph(itemList("Направления экосистемы PRO", directions.map((d) => ({ name: `${d.code} — ${d.title}`, path: `/services/${d.slug}/` }))))} />
      <Section className="pt-10">
        <Container>
          <SectionHead
            as="h1"
            className="mt-6"
            title="Направления экосистемы PRO"
            text="Экосистема PRO — пять направлений: ситуационный центр (Центр Правды), ИИ PRO-AI, платформы PRO-INC, аналитика PRO-DATA и системы безопасности PRO-TECHNO. Их объединяет ситуационный центр, а конфигурацию собираем под задачу заказчика."
          />
          <div data-reveal className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {directions.map((d) => <DirectionCard key={d.slug} d={d} />)}
          </div>
        </Container>
      </Section>
      <Section className="bg-card">
        <Container>
          <SectionHead
            eyebrow="отрасли"
            title="Где работает экосистема ECO-PRO"
            text="Направления собираются в единый контур под задачи конкретной отрасли: от контроля касс и выкладки в рознице до охраны труда на производстве и в логистике."
          />
          <div data-reveal className="grid gap-4 md:grid-cols-3">
            {industries.map((i) => <IndustryCard key={i.slug} i={i} />)}
          </div>
          <div className="mt-10 flex flex-wrap justify-center gap-3">
            <Button asChild variant="secondary"><Link href="/cases/">Кейсы внедрения</Link></Button>
            <Button asChild variant="secondary"><Link href="/objects/">Объекты и логистические парки</Link></Button>
            <Button asChild variant="secondary"><Link href="/glossary/">Глоссарий терминов</Link></Button>
            <Button asChild variant="secondary"><Link href="/documents/">Лицензии и рекомендации</Link></Button>
          </div>
        </Container>
      </Section>
      <CtaBlock />
    </>
  );
}
