import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { facilityObjects, objectsHub } from "@/content/objects";
import { directions } from "@/content/directions";
import { site } from "@/content/site";
import { Container, PageHero, Section, SectionHead } from "@/components/container";
import { CtaBlock, DirectionCard } from "@/components/blocks";
import { ObjectsMap } from "@/components/objects-map";
import { JsonLd } from "@/components/json-ld";
import { graph, itemList } from "@/lib/schema";

export const metadata: Metadata = {
  title: objectsHub.metaTitle,
  description: objectsHub.metaDescription,
  alternates: { canonical: "/objects/" },
  openGraph: {
    title: `${objectsHub.metaTitle} — ${site.name}`,
    description: objectsHub.metaDescription,
    url: `${site.url}/objects/`,
    images: ["/og.png"],
  },
};

export default function ObjectsHubPage() {
  const keyDirections = directions.filter((d) =>
    ["situation-center", "video-analytics-ai", "digital-checklists", "security-systems"].includes(d.slug),
  );

  return (
    <>
      <JsonLd
        data={graph(
          itemList(
            objectsHub.h1,
            facilityObjects.map((o) => ({ name: o.h1, path: `/objects/${o.slug}/` })),
          ),
        )}
      />

      <PageHero eyebrow={objectsHub.eyebrow} title={objectsHub.h1} answer={objectsHub.answer} />

      <Section className="bg-card">
        <Container>
          <SectionHead
            eyebrow="карта площадок"
            title="Где работает удалённый контроль ECO-PRO"
            text="На карте отмечены пять крупных логистических и индустриальных парков Москвы, Санкт-Петербурга и Екатеринбурга. Подключаемся удалённо в любом регионе России."
          />
          <ObjectsMap />
        </Container>
      </Section>

      <Section>
        <Container>
          <SectionHead
            eyebrow="справочник площадок"
            title="Разборы логистических и индустриальных парков"
            text="Открытые характеристики площадок, типовые зоны потерь и сценарии подключения ситуационного центра без замены камер."
          />
          <div className="mx-auto mb-10 max-w-3xl space-y-4">
            {objectsHub.intro.map((p) => (
              <p key={p} className="ds-body !text-[var(--c-text)]">
                {p}
              </p>
            ))}
          </div>
          <div data-reveal className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {facilityObjects.map((o) => (
              <Link
                key={o.slug}
                href={`/objects/${o.slug}/`}
                className="ds-tile ds-tile-click group flex flex-col p-6 sm:p-8"
              >
                <span className="ds-label">
                  {o.kindLabel} · {o.city}
                </span>
                <h3 className="ds-h4 mt-2 group-hover:text-[var(--c-brand)]">{o.name}</h3>
                <p className="ds-small mt-3 flex-1">{o.area}. {o.classLabel}. Девелопер: {o.developer}.</p>
                <span className="mt-6 inline-flex items-center gap-1.5 text-[15px] font-medium group-hover:text-[var(--c-brand)]">
                  Смотреть разбор
                  <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>
          <p className="ds-small mx-auto mt-10 max-w-3xl text-center">
            Справочник составлен по открытым источникам. Мы не заявляем о наличии контракта с управляющими компаниями указанных парков — ECO-PRO подключается удалённо к системам безопасности арендаторов и собственников помещений.
          </p>
        </Container>
      </Section>

      <Section className="bg-card">
        <Container>
          <SectionHead
            eyebrow="инструменты контроля"
            title="Какие направления ECO-PRO работают на складах и производствах"
            text="Экосистема собирается под задачи конкретного объекта: от удалённого видеомониторинга до машинного зрения и обслуживания систем безопасности."
          />
          <div data-reveal className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {keyDirections.map((d) => (
              <DirectionCard key={d.slug} d={d} />
            ))}
          </div>
        </Container>
      </Section>

      <CtaBlock
        eyebrow="пилот за 60 дней"
        title="Обсудим контроль вашего склада или производства"
        text="Покажем кейсы по логистике и производству, согласуем чек-лист проверок и запустим удалённый пилот на 1⁠–⁠10 объектах без замены камер."
      />
    </>
  );
}
