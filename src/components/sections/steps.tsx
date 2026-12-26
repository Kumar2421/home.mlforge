import type { ReactNode } from "react";
import {
  AiPlatformScreen,
  LeadGenScreen,
  PanelMockup,
  SeoCmoScreen,
} from "@/components/dashboard-ui";
import { Reveal } from "@/components/reveal";
import { ButtonArrow } from "@/components/ui/nova-button";

const STEPS: {
  kicker: string;
  title: string;
  body: string;
  panelTitle: string;
  href: string;
  screen: ReactNode;
}[] = [
  {
    kicker: "AI platform",
    title: "Train, evaluate and deploy models from one console",
    body: "Retrieval, agents and forecasting on your own data, shipped with evaluation suites so you can see what works before release.",
    panelTitle: "mlforge.in",
    href: "https://mlforge.in",
    screen: <AiPlatformScreen />,
  },
  {
    kicker: "SEO & AI CMO",
    title: "Hire an AI CMO for your search growth",
    body: "Plan, write and publish content for SEO and GEO, then track how you show up in search results and AI answers.",
    panelTitle: "marlo.mlforge.in",
    href: "https://marlo.mlforge.in",
    screen: <SeoCmoScreen />,
  },
  {
    kicker: "Lead generation",
    title: "Find who needs you before your competitors do",
    body: "Prospecting and enrichment surfaced against your ICP filters — search, tag and route leads straight into the pipeline, ranked by intent.",
    panelTitle: "lead.mlforge.in",
    href: "https://lead.mlforge.in",
    screen: <LeadGenScreen />,
  },
];

export function Steps() {
  return (
    <section className="container-bleed py-20 sm:py-28">
      <h2 className="sr-only">How an engagement runs</h2>

      <ol className="flex flex-col gap-20 lg:gap-40">
        {STEPS.map((item) => (
          <li
            key={item.kicker}
            className="grid items-center gap-10 lg:grid-cols-2"
          >
            <Reveal>
              <p className="text-lead text-brand">{item.kicker}</p>
              <h3 className="mt-2 text-h3">{item.title}</h3>
              <p className="mt-4 max-w-[46ch] text-body text-ink-60">
                {item.body}
              </p>
              <a
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group mt-6 inline-flex min-h-11 items-center gap-2 text-body font-medium"
              >
                Open {item.panelTitle}
                <ButtonArrow />
              </a>
            </Reveal>

            <Reveal
              direction="right"
              delay={100}
              className="nova-dotfield grid place-items-center overflow-hidden rounded-panel bg-[#ececec] p-6 sm:p-10"
            >
              <PanelMockup title={item.panelTitle}>{item.screen}</PanelMockup>
            </Reveal>
          </li>
        ))}
      </ol>
    </section>
  );
}
