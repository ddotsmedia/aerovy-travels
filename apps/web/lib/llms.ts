import { routes, routePath } from "@/content/flights/routes";
import { visaList } from "@/content/visa";
import { CONTENT_UPDATED } from "@/content/seo/meta";
import { quickAnswer, routeFacts } from "@/lib/route-content";
import { TYPE_LABEL, visaPath, visaQuickAnswer } from "@/lib/visa-content";
import { SITE_URL } from "@/lib/seo";
import { siteConfig, formatPhone } from "@/lib/site-config";
import { isHidden } from "@/lib/pages";

const u = (p: string) => `${SITE_URL}${p}`;

const head = () => `# ${siteConfig.name}

> Aerovy Travels is a travel agency in Abu Dhabi, UAE. We book flights, hotels, visas, travel insurance and holiday packages for UAE residents. Our UAE-based travel agents reply on WhatsApp, usually within 30 minutes.

## Contact
- WhatsApp: ${formatPhone(siteConfig.whatsapp)}
- Phones: ${siteConfig.phones.map(formatPhone).join(", ")}
- Email: ${siteConfig.email}
- Website: ${SITE_URL}
- Office: ${siteConfig.address}
`;

// hidden = paths the admin has hidden; they are left out of every list.
export function llmsTxt(hidden: string[] = []) {
  const show = (p: string) => !isHidden(p, hidden);
  const main: [string, string][] = [
    ["Flights hub", "/flights"],
    ["Visa hub", "/visa"],
    ["Visa free countries for UAE residents", "/visa/visa-free-countries-for-uae-residents"],
    ["Visa on arrival for UAE residents", "/visa/visa-on-arrival-for-uae-residents"],
    ["Holidays", "/holidays"],
    ["Eid breaks", "/eid-breaks"],
    ["Honeymoon packages", "/honeymoon"],
    ["Staycations", "/staycations"],
    ["UAE visit visa", "/visit-visa-uae"],
    ["About", "/about"],
    ["Contact", "/contact"],
  ];
  return `${head()}
## Services
- Flight tickets from Abu Dhabi and Dubai (fares sent by our agents; no prices are published)
- Visa assistance for UAE residents
- Hotels, travel insurance and holiday packages

## Main pages
${main
  .filter(([, p]) => show(p))
  .map(([name, p]) => `- [${name}](${u(p)})`)
  .join("\n")}

## Flight routes from Abu Dhabi
${show("/flights") ? routes.map((r) => `- [Abu Dhabi to ${r.city} flights](${u(routePath(r))})`).join("\n") : ""}

## Visa guides for UAE residents
${show("/visa") ? visaList.map((v) => `- [${v.country} visa for UAE residents](${u(visaPath(v))}): ${TYPE_LABEL[v.visaType]}`).join("\n") : ""}

## Full content
- [llms-full.txt](${u("/llms-full.txt")})
`;
}

export function llmsFullTxt(hidden: string[] = []) {
  const show = (p: string) => !isHidden(p, hidden);
  const r = !show("/flights")
    ? ""
    : routes
        .map((x) => {
          const f = routeFacts(x);
          return `### Abu Dhabi to ${x.city} flights\nURL: ${u(routePath(x))}\n${quickAnswer(x)}\n- Airports: AUH to ${x.code} (${x.airportName})\n- Distance: ${f.dist}; approximate non-stop flight time: ${f.time}\n- Time difference: ${x.city} is ${x.tz}\n- Currency: ${x.currency}\n`;
        })
        .join("\n");
  const v = !show("/visa")
    ? ""
    : visaList
        .map(
          (x) =>
            `### ${x.country} visa for UAE residents\nURL: ${u(visaPath(x))}\n${visaQuickAnswer(x)}\n${x.stayDays ? `- Stay: ${x.stayDays}\n` : ""}${x.fee ? `- Fee: ${x.fee}\n` : ""}${x.officialSources.map((s) => `- Source: ${s.url}`).join("\n")}\n`,
        )
        .join("\n");
  return `${head()}\nLast updated: ${CONTENT_UPDATED}\n\n## Flight routes\n\n${r}\n## Visa guides\n\n${v}`;
}
