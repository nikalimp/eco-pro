"use client";

import { useEffect, useState } from "react";

const STORAGE_KEY = "eco-pro-analytics-consent";
type Consent = "accepted" | "declined";
type Metrika = ((...args: unknown[]) => void) & { a?: unknown[][]; l?: number };

function loadMetrika(id: number) {
  const src = `https://mc.yandex.ru/metrika/tag.js?id=${id}`;
  if (Array.from(document.scripts).some((script) => script.src === src)) return;

  const global = window as Window & { ym?: Metrika };
  const ym: Metrika = global.ym ?? ((...args) => {
    (ym.a ??= []).push(args);
  });
  global.ym = ym;
  ym.l ??= Date.now();
  ym(id, "init", {
    ssr: true,
    clickmap: true,
    referrer: document.referrer,
    url: location.href,
    accurateTrackBounce: true,
    trackLinks: true,
  });

  const script = document.createElement("script");
  script.async = true;
  script.src = src;
  document.head.appendChild(script);
}

export function CookieBanner({ metrikaId }: { metrikaId: number }) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!metrikaId) return;
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved === "accepted") {
        loadMetrika(metrikaId);
        return;
      }
      if (saved === "declined") return;
    } catch {}
    setVisible(true);
  }, [metrikaId]);

  if (!visible) return null;

  function save(consent: Consent) {
    try {
      localStorage.setItem(STORAGE_KEY, consent);
    } catch {}
    if (consent === "accepted") loadMetrika(metrikaId);
    setVisible(false);
  }

  return (
    <div
      id="cookie-banner"
      role="region"
      aria-label="Настройки cookies"
      className="fixed inset-x-3 bottom-3 z-50 mx-auto flex max-w-xl flex-col gap-3 border bg-background p-4 text-sm shadow-lg"
    >
      <p className="text-muted-foreground">
        Яндекс Метрика помогает анализировать посещаемость сайта. Подробнее в <a href="/privacy-policy/" className="underline underline-offset-4 hover:text-foreground">политике обработки данных</a>.
      </p>
      <div className="flex flex-wrap gap-2">
        <button type="button" data-accept onClick={() => save("accepted")} className="min-h-11 rounded-md bg-primary px-4 font-medium text-primary-foreground">
          Разрешить аналитику
        </button>
        <button type="button" onClick={() => save("declined")} className="min-h-11 rounded-md border px-4 font-medium">
          Отклонить
        </button>
      </div>
    </div>
  );
}
