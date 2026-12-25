// llms.txt и llms-full.txt (https://llmstxt.org) — генерируются из того же контента, что и страницы.
import { glossary } from "@/content/glossary";
import { site } from "@/content/site";
import { directions } from "@/content/directions";
import { industries } from "@/content/industries";
import { cases } from "@/content/cases";
import { facilityObjects } from "@/content/objects";
import { docsCompany, letters, licenses } from "@/content/documents";
import { home, homeFaq } from "@/content/home";
import { getPosts } from "./posts";

// Простой текст для нейросетей: неразрывные пробелы типографа заменяем обычными
const plain = (s: string) => s.replace(/ /g, " ").replace(/⁠/g, "");
const c = site.contacts;

function contacts() {
  return [
    `- Телефон: ${c.phoneDisplay}`,
    `- Почта: ${c.email}`,
    `- Telegram: ${c.telegram}`,
    `- Адрес: ${c.address.city}, ${c.address.street}`,
    `- Юрлицо: ${site.legalName}, ИНН ${site.legal.inn}, ОГРН ${site.legal.ogrn}`,
    `- Сайт: ${site.url}`,
  ].join("\n");
}

export function llmsTxt() {
  const posts = getPosts();
  return plain(`# ${site.name}

> ${home.answer}

Другие названия: ${site.alternateName.join(", ")}. Основана в ${site.foundingYear} году. 20 лет опыта удалённого видеомониторинга, 600 объектов в РФ, 3 ситуационных центра, 200+ операторов-аналитиков, все 8 федеральных округов. Пилот ситуационного центра — 60 дней на 1–10 объектах. Главное действие — встреча: ${site.url}/#vstrecha

## Направления
${directions.map((d) => `- [${d.code} — ${d.title}](${site.url}/services/${d.slug}/): ${d.short}`).join("\n")}

## Отрасли
${industries.map((i) => `- [${i.title}](${site.url}/industries/${i.slug}/): ${i.short}`).join("\n")}

## Логистические и индустриальные объекты
- [Справочник объектов и карта площадок](${site.url}/objects/)
${facilityObjects.map((o) => `- [${o.name} (${o.city})](${site.url}/objects/${o.slug}/): ${o.classLabel}, ${o.area}`).join("\n")}

## Кейсы
- [Все кейсы внедрения](${site.url}/cases/)
${cases.map((k) => `- [${k.tag}: ${k.title}](${site.url}/cases/${k.id}/): ${k.value} — ${k.valueLabel}`).join("\n")}
${posts.length ? `\n## Статьи\n${posts.map((p) => `- [${p.title}](${site.url}/blog/${p.slug}/): ${p.description}`).join("\n")}\n` : ""}
## Лицензии и рекомендации
- [Лицензии, допуски СРО и рекомендательные письма](${site.url}/documents/): ${docsCompany.name} (${docsCompany.role}) — ${licenses.map((d) => `${d.title}${d.meta ? ` ${d.meta}` : ""}`).join("; ")}. Рекомендации: ${letters.map((d) => d.issuer).join("; ")}.

## О компании
- [Главная: экосистема, география, команда, путь к результату, FAQ](${site.url}/)
- [Глоссарий: воровство власти, Центр Правды, индекс управляемости CEO, эффект наблюдателя](${site.url}/glossary/)
${glossary.terms.map((t) => `  - [${t.term}](${site.url}/glossary/${t.id}/)`).join("\n")}
- Подробная версия для LLM: ${site.url}/llms-full.txt

## Контакты
${contacts()}
`);
}

export function llmsFullTxt() {
  const dirBlocks = directions.map(
    (d) =>
      `## ${d.h1}\nURL: ${site.url}/services/${d.slug}/\n\n${d.answer}\n\nЧто входит:\n${d.features.map((f) => `- ${f.title}: ${f.text}`).join("\n")}\n\nМесто в контуре ситуационного центра: ${d.roleInContour}\n${d.note ? `\n${d.note}\n` : ""}\nВопросы:\n${d.faq.map((f) => `- ${f.q} ${f.a}`).join("\n")}`,
  );
  const indBlocks = industries.map(
    (i) => `## ${i.h1}\nURL: ${site.url}/industries/${i.slug}/\n\n${i.answer}\n\nЗадачи:\n${i.tasks.map((t) => `- ${t}`).join("\n")}\n\nВопросы:\n${i.faq.map((f) => `- ${f.q} ${f.a}`).join("\n")}`,
  );
  const objBlocks = facilityObjects.map(
    (o) => `## ${o.h1}\nURL: ${site.url}/objects/${o.slug}/\n\n${o.answer}\n\nХарактеристики:\n${o.facts.map(([k, v]) => `- ${k}: ${v}`).join("\n")}\n\nВопросы:\n${o.faq.map((f) => `- ${f.q} ${f.a}`).join("\n")}`,
  );
  const caseBlock = cases.map((k) => `## ${k.tag}: ${k.title}\nURL: ${site.url}/cases/${k.id}/\nМасштаб: ${k.scale}\n\n${k.situation.join(" ")}\n\nРезультат: ${k.results.join("; ")}.${k.economics ? `\n\nЭкономика: ${k.economics}` : ""}`).join("\n\n");
  const steps = home.path.steps.map((s, n) => `${n + 1}. ${s.title}: ${s.text}`).join("\n");
  const team = home.team.people.map((p) => `- ${p.name} — ${p.role}`).join("\n");
  const posts = getPosts().map((p) => `## ${p.title}\nURL: ${site.url}/blog/${p.slug}/\nДата: ${p.updated ?? p.date}\n\n${p.body}`);
  return plain(
    `${llmsTxt()}\n---\n\n# Частые вопросы\n\n${homeFaq.map((f) => `- ${f.q} ${f.a}`).join("\n")}\n\n---\n\n# Направления\n\n${dirBlocks.join("\n\n")}\n\n---\n\n# Отрасли\n\n${indBlocks.join("\n\n")}\n\n---\n\n# Логистические и индустриальные объекты\n\n${objBlocks.join("\n\n")}\n\n---\n\n# Кейсы внедрения\n\n${caseBlock}\n\n---\n\n# Как начинается работа\n\n${steps}\n\n---\n\n# Команда\n\n${team}\n${posts.length ? `\n---\n\n# Статьи\n\n${posts.join("\n\n")}\n` : ""}`,
  );
}
