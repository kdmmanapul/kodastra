/**
 * /llms.txt - a plain-markdown briefing for LLMs and answer engines
 * (https://llmstxt.org). Generated from the same data as the pages, so it
 * can't drift from the site. Prerendered at build time.
 */
import { PROJECTS, isLive, type Project } from "@/lib/projects";
import { CARE_PLANS, PAYMENT_RULE, SERVICE_LIST, carePrice, priceSummary } from "@/lib/services";
import { FAQ, SITE, TECHNOLOGIES, absoluteUrl } from "@/lib/site";

export const dynamic = "force-static";

function entry(p: Project): string {
  const live = p.links ? ` Live at ${p.links.map((l) => l.href).join(", ")}.` : "";
  return `- [${p.full}](${absoluteUrl(`/work/${p.slug}`)}): ${p.summary}${live} Stack: ${p.stack.join(", ")}.`;
}

export function GET() {
  const live = PROJECTS.filter(isLive);
  const concepts = PROJECTS.filter((p) => !isLive(p));

  const body = `# ${SITE.name}

> ${SITE.description}

Kodastra is a software agency. It builds AI integrations, software, apps, websites and games, and handles the SEO, AEO, marketing, design and branding around them, from product planning through to launch. Technologies: ${TECHNOLOGIES.join(", ")}.

## Services

Each service has its own page with a plain-language explanation, what is included and typical price ranges in USD. All of them are listed at ${absoluteUrl("/services")}.

${SERVICE_LIST.map((s) => `- [${s.title}](${absoluteUrl(`/services/${s.slug}`)}): ${s.short} ${priceSummary(s)}`).join("\n")}

## Pricing and terms

- Every project gets one fixed price before work starts.
- ${PAYMENT_RULE}
- After launch, a monthly care plan is available: ${CARE_PLANS.map((p) => `${p.name} at ${carePrice(p)}`).join(", ")}.

## Live products

${live.map(entry).join("\n")}

## Concept builds

Fictional brands with real, working code, built to show range.

${concepts.map(entry).join("\n")}

## FAQ

${FAQ.map(({ q, a }) => `### ${q}\n\n${a}`).join("\n\n")}

## Contact

- [Start a project](${absoluteUrl("/start")})
- [Rapid build sprints for single features and fixes](${absoluteUrl("/sprint")})
- [Work index](${absoluteUrl("/")})
`;

  return new Response(body, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
