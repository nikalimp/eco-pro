import type { Metadata } from "next";
import "@fontsource-variable/geologica/wght.css"; // Geologica — основной шрифт по гайдлайну, локально
import "./globals.css";
import "@/components/ds/tokens.css";
import "@/components/site.css";
import { site } from "@/content/site";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { CookieBanner } from "@/components/cookie-banner";
import { JsonLd } from "@/components/json-ld";
import { MeetingModal } from "@/components/meeting-modal";
import { Reveal } from "@/components/reveal";
import { graph, orgSchema, personSchema, websiteSchema } from "@/lib/schema";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: site.title, template: `%s — ${site.name}` },
  description: site.description,
  alternates: { canonical: "/" },
  openGraph: { type: "website", locale: site.locale, siteName: site.name, title: site.title, description: site.description, url: site.url, images: [{ url: "/og.png", width: 1200, height: 630, alt: site.name }] },
  robots: site.noindex ? { index: false, follow: false } : { index: true, follow: true },
  verification: { yandex: "fb316161640860aa" },
};

// Появление блоков при прокрутке: [data-reveal] получает .in, когда попадает в экран
// Подсветка карточек .spot за курсором
const spotScript = `(function(){if(!matchMedia('(hover: hover)').matches)return;var raf=0,ev=null;document.addEventListener('pointermove',function(e){ev=e;if(raf)return;raf=requestAnimationFrame(function(){raf=0;var t=ev.target&&ev.target.closest&&ev.target.closest('.spot');if(!t)return;var r=t.getBoundingClientRect();t.style.setProperty('--mx',(ev.clientX-r.left)+'px');t.style.setProperty('--my',(ev.clientY-r.top)+'px')})},{passive:true})})();`;

// Сайт только в светлой теме, как pro-nas.pro (решение команды 05.11): скрипт лишь отмечает, что JavaScript включён
const themeScript = `document.documentElement.classList.add('js')`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const metrikaId = site.noindex || process.env.NEXT_PUBLIC_SITE_INDEXABLE === "false" ? 0 : site.metrikaId;
  return (
    <html lang={site.lang} suppressHydrationWarning>
      <head>
        {/* Метка «JS работает» — до отрисовки, чтобы анимации появления не мигали */}
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <JsonLd data={graph(websiteSchema, orgSchema, personSchema)} />
      </head>
      <body className="ds flex min-h-screen flex-col">
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-50 focus:rounded-md focus:bg-background focus:px-3 focus:py-2">К содержанию</a>
        <Header />
        <main id="main" className="flex-1">{children}</main>
        <Footer />
        <MeetingModal />
        <CookieBanner metrikaId={metrikaId} />
        <Reveal />
        <script dangerouslySetInnerHTML={{ __html: spotScript }} />
      </body>
    </html>
  );
}
