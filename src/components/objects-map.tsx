"use client";
import { useState } from "react";
import Link from "next/link";
import { ArrowRight, MapPin } from "lucide-react";
import { geoMap } from "@/content/geo-map";
import { facilityObjects, type FacilityObject } from "@/content/objects";

// Интерактивная карта объектов на базе контура России (src/content/geo-map.ts, Natural Earth 50m).
// Без внешних скриптов и карт-провайдеров — работает в РФ и без JavaScript (список объектов под картой).
export function ObjectsMap({ activeSlug }: { activeSlug?: string }) {
  const initial = (activeSlug ? facilityObjects.find((o) => o.slug === activeSlug) : undefined) ?? facilityObjects[0];
  const [selected, setSelected] = useState<FacilityObject>(initial);

  return (
    <div className="grid gap-6 lg:grid-cols-[1.35fr_1fr] lg:items-stretch">
      <div className="ds-tile relative overflow-hidden p-4 sm:p-6">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2 text-xs text-[var(--c-text-3)]">
          <span className="ds-label">Карта площадок (Европейская часть РФ и Урал)</span>
          <span>Нажмите на метку объекта</span>
        </div>
        <svg
          viewBox="30 95 315 280"
          className="h-auto w-full"
          role="img"
          aria-label="Карта логистических и индустриальных парков России, где доступен удалённый контроль ECO-PRO"
        >
          <path d={geoMap.path} fill="var(--c-layer)" stroke="var(--c-border-strong)" strokeWidth="1" />
          {facilityObjects.map((o) => {
            const isSelected = o.slug === selected.slug;
            return (
              <g
                key={o.slug}
                transform={`translate(${o.map.x}, ${o.map.y})`}
                className="cursor-pointer"
                onClick={() => setSelected(o)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setSelected(o);
                  }
                }}
                tabIndex={0}
                role="button"
                aria-label={`${o.name} (${o.city})`}
                aria-pressed={isSelected}
              >
                {isSelected && <circle r="11" fill="var(--c-brand)" opacity="0.18" />}
                <circle
                  r={isSelected ? 5.5 : 4.2}
                  fill={isSelected ? "var(--c-brand)" : "var(--c-text)"}
                  stroke="var(--c-bg)"
                  strokeWidth="1.5"
                />
                <text
                  x="8"
                  y="3"
                  fontSize="8.5"
                  fontWeight={isSelected ? 600 : 500}
                  fill={isSelected ? "var(--c-brand)" : "var(--c-text)"}
                >
                  {o.shortName}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      <aside className="ds-tile flex flex-col justify-between p-6 sm:p-8" aria-live="polite">
        <div>
          <p className="ds-eyebrow flex items-center gap-1.5">
            <MapPin className="size-3.5 text-[var(--c-brand)]" aria-hidden="true" />
            {selected.kindLabel} · {selected.city}
          </p>
          <h3 className="ds-h3 mt-4">{selected.name}</h3>
          <p className="ds-small mt-3">{selected.address}</p>
          <dl className="mt-6 space-y-3 border-t border-[var(--c-border)] pt-5 text-sm">
            <div className="flex justify-between gap-4">
              <dt className="text-[var(--c-text-3)]">Класс</dt>
              <dd className="text-right font-medium text-[var(--c-text)]">{selected.classLabel}</dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt className="text-[var(--c-text-3)]">Масштаб</dt>
              <dd className="text-right font-medium text-[var(--c-text)]">{selected.area}</dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt className="text-[var(--c-text-3)]">Девелопер</dt>
              <dd className="text-right font-medium text-[var(--c-text)]">{selected.developer}</dd>
            </div>
          </dl>
        </div>
        <div className="mt-8 border-t border-[var(--c-border)] pt-5">
          {selected.slug === activeSlug ? (
            <a
              href="#vstrecha"
              className="inline-flex items-center gap-2 text-[15px] font-medium text-[var(--c-brand)] hover:underline"
            >
              Обсудить пилот на этом объекте
              <ArrowRight className="size-4" aria-hidden="true" />
            </a>
          ) : (
            <Link
              href={`/objects/${selected.slug}/`}
              className="inline-flex items-center gap-2 text-[15px] font-medium text-[var(--c-brand)] hover:underline"
            >
              Открыть разбор площадки
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          )}
        </div>
      </aside>
    </div>
  );
}
