import { routes, routePath } from "@/content/flights/routes";
import { visaList } from "@/content/visa";
import { CONTENT_UPDATED } from "@/content/seo/meta";
import { quickAnswer, routeFacts } from "@/lib/route-content";
import { TYPE_LABEL, visaPath, visaQuickAnswer } from "@/lib/visa-content";
import { SITE_URL } from "@/lib/seo";
import { siteConfig, formatPhone } from "@/lib/site-config";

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

export function llmsTxt() {
  return `${head()}
## Services
- Flight tickets from Abu Dhabi and Dubai (fares sent by our agents; no prices are published)
- Visa assistance for UAE residents
- Hotels, travel insurance and holiday packages

## Main pages
- [Flights hub](${u("/flights")})
- [Visa hub](${u("/visa")})
- [Visa free countries for UAE residents](${u("/visa/visa-free-countries-for-uae-residents")})
- [Visa on arrival for UAE residents](${u("/visa/visa-on-arrival-for-uae-residents")})
- [Holidays](${u("/holidays")})
- [About](${u("/about")})
- [Contact](${u("/contact")})

## Flight routes from Abu Dhabi
${routes.map((r) => `- [Abu Dhabi to ${r.city} flights](${u(routePath(r))})`).join("\n")}

## Visa guides for UAE residents
${visaList.map((v) => `- [${v.country} visa for UAE residents](${u(visaPath(v))}): ${TYPE_LABEL[v.visaType]}`).join("\n")}

## Full content
- [llms-full.txt](${u("/llms-full.txt")})
`;
}

export function llmsFullTxt() {
  const r = routes
    .map((x) => {
      const f = routeFacts(x);
      return `### Abu Dhabi to ${x.city} flights\nURL: ${u(routePath(x))}\n${quickAnswer(x)}\n- Airports: AUH to ${x.code} (${x.airportName})\n- Distance: ${f.dist}; approximate non-stop flight time: ${f.time}\n- Time difference: ${x.city} is ${x.tz}\n- Currency: ${x.currency}\n`;
    })
    .join("\n");
  const v = visaList
    .map(
      (x) =>
        `### ${x.country} visa for UAE residents\nURL: ${u(visaPath(x))}\n${visaQuickAnswer(x)}\n${x.stayDays ? `- Stay: ${x.stayDays}\n` : ""}${x.fee ? `- Fee: ${x.fee}\n` : ""}${x.officialSources.map((s) => `- Source: ${s.url}`).join("\n")}\n`,
    )
    .join("\n");
  return `${head()}\nLast updated: ${CONTENT_UPDATED}\n\n## Flight routes\n\n${r}\n## Visa guides\n\n${v}`;
}
