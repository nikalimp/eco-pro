import type { Metadata } from "next";
import Link from "next/link";
import { industries } from "@/content/industries";
import { directions } from "@/content/directions";
import { Container, Section, SectionHead } from "@/components/container";
import { CtaBlock, DirectionCard, IndustryCard } from "@/components/blocks";
import { Button } from "@/components/ds";
import { JsonLd } from "@/components/json-ld";
import { graph, itemList } from "@/lib/schema";

export const metadata: Metadata = {
  title: "Решения для ритейла, HoReCa, производства и логистики",
  description:
    "Экосистема ECO-PRO для отраслей: розница и e-commerce, гостиницы и рестораны, производство и логистика. Контроль потерь, дисциплины и регламентов.",
  alternates: { canonical: "/industries/" },
};

export default function Industries() {
  return (
    <>
      <JsonLd data={graph(itemList("Отраслевые решения ECO-PRO", industries.map((i) => ({ name: i.title, path: `/industries/${i.slug}/` }))))} />
      <Section className="pt-10">
        <Container>
          <SectionHead
            as="h1"
            className="mt-6"
            title="Решения для отраслей"
            text="Экосистема ECO-PRO адаптируется под специфику отрасли: розница и e-commerce, гостиницы и рестораны, производство и логистика. Для каждой — свои задачи контроля, кейсы и конфигурация направлений."
          />
          <div data-reveal className="grid gap-4 md:grid-cols-3">
            {industries.map((i) => <IndustryCard key={i.slug} i={i} />)}
          </div>
        </Container>
      </Section>
      <Section className="bg-card">
        <Container>
          <SectionHead
            eyebrow="направления"
            title="Инструменты контроля для любой сети"
            text="В каждой отрасли работают одни и те же пять модулей экосистемы, настроенные под регламенты и зоны потерь заказчика."
          />
          <div data-reveal className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {directions.map((d) => <DirectionCard key={d.slug} d={d} />)}
          </div>
          <div className="mt-10 flex flex-wrap justify-center gap-3">
            <Button asChild variant="secondary"><Link href="/cases/">Все кейсы</Link></Button>
            <Button asChild variant="secondary"><Link href="/objects/">Логистические и индустриальные парки</Link></Button>
            <Button asChild variant="secondary"><Link href="/glossary/">Глоссарий ECO-PRO</Link></Button>
          </div>
        </Container>
      </Section>
      <CtaBlock />
    </>
  );
}
