"use client";

import { useEffect, useState } from "react";
import { site } from "@/content/site";

const STORAGE_KEY = "eco-pro-analytics-consent";
const DEFER_MS = 3500;
type Consent = "accepted" | "declined";
type Metrika = ((...args: unknown[]) => void) & { a?: unknown[][]; l?: number };

export function loadMetrika(id: number) {
  if (!id || typeof window === "undefined" || location.hostname !== new URL(site.url).hostname) return;
  const src = `https://mc.yandex.ru/metrika/tag.js?id=${id}`;
  if (Array.from(document.scripts).some((script) => script.src === src)) return;

  const global = window as Window & { ym?: Metrika };
  const ym: Metrika =
    global.ym ??
    ((...args) => {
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
    webvisor: false,
  });

  const script = document.createElement("script");
  script.async = true;
  script.src = src;
  document.head.appendChild(script);
}

// Отправка цели в Яндекс.Метрику. Если согласие уже дано, а скрипт ещё ждёт отложенной загрузки,
// подгружаем счётчик сразу, чтобы не потерять конверсию.
export function reachMetrikaGoal(goal: string) {
  const id = site.metrikaId;
  if (!id || typeof window === "undefined" || location.hostname !== new URL(site.url).hostname) return;
  try {
    if (localStorage.getItem(STORAGE_KEY) === "accepted") loadMetrika(id);
  } catch {}
  (window as Window & { ym?: Metrika }).ym?.(id, "reachGoal", goal);
}

export function CookieBanner({ metrikaId }: { metrikaId: number }) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!metrikaId) return;
    let saved: string | null = null;
    try {
      saved = localStorage.getItem(STORAGE_KEY);
    } catch {}

    if (saved === "declined") return;
    if (saved !== "accepted") {
      setVisible(true);
      return;
    }

    // Отложенная загрузка Метрики (exp-007): до первого взаимодействия пользователя или через 3,5 с простоя,
    // чтобы не мешать LCP и основному потоку на мобильных.
    let loaded = false;
    const events: (keyof WindowEventMap)[] = ["pointerdown", "keydown", "scroll", "touchstart"];
    let timer: number | undefined;
    let idleId: number | undefined;

    const cleanup = () => {
      events.forEach((ev) => window.removeEventListener(ev, trigger));
      if (timer !== undefined) window.clearTimeout(timer);
      if (idleId !== undefined && "cancelIdleCallback" in window) {
        (window as Window & { cancelIdleCallback: (id: number) => void }).cancelIdleCallback(idleId);
      }
    };

    const trigger = () => {
      if (loaded) return;
      loaded = true;
      cleanup();
      loadMetrika(metrikaId);
    };

    events.forEach((ev) => window.addEventListener(ev, trigger, { once: true, passive: true }));
    timer = window.setTimeout(() => {
      if ("requestIdleCallback" in window) {
        idleId = (window as Window & { requestIdleCallback: (cb: () => void, opts?: { timeout: number }) => number }).requestIdleCallback(
          trigger,
          { timeout: 1500 },
        );
      } else {
        trigger();
      }
    }, DEFER_MS);

    return cleanup;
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
