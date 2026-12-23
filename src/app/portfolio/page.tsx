import type { Metadata } from "next";
import { DecisionReplay } from "@/components/portfolio/DecisionReplay";
import { NetworkWorkHighlights } from "@/components/portfolio/NetworkWorkHighlights";
import { OperationsWorkbench } from "@/components/portfolio/OperationsWorkbench";

export const metadata: Metadata = {
  title: "Portfolio",
  description: "Selected work in network deployment and automation.",
};

const caseStudySections = [
  {
    title: "The problem",
    text: "The team needed to verify console access before handing off network equipment. Running checks one device at a time slowed triage, and temporary connection failures made it harder to tell what needed follow-up.",
  },
  {
    title: "My contribution",
    text: "A teammate designed the original validation workflow. I adapted it to run independent checks in parallel and improved how it handled retries when a check did not finish on the first attempt.",
  },
  {
    title: "The result",
    text: "The team could validate a batch of devices faster and distinguish stale reports from issues that still needed attention.",
  },
];

export default function PortfolioPage() {
  return (
    <div className="mx-auto max-w-3xl space-y-8">
      <header>
        <h1 className="text-3xl font-bold tracking-tight text-zinc-900 sm:text-4xl dark:text-zinc-50">
          Portfolio
        </h1>
        <p className="mt-3 text-base leading-relaxed text-zinc-600 dark:text-zinc-400">
          Selected work in network deployment and automation.
        </p>
      </header>

      <OperationsWorkbench />

      <DecisionReplay />

      <article
        aria-labelledby="console-validation-heading"
        className="rounded-2xl border border-zinc-200 bg-white p-6 sm:p-8 dark:border-zinc-800 dark:bg-zinc-900/60"
      >
        <h2
          id="console-validation-heading"
          className="text-2xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-50"
        >
          Improving network console validation
        </h2>
        <div className="mt-6 space-y-5">
          {caseStudySections.map(({ title, text }) => (
            <section key={title}>
              <h3 className="text-base font-semibold text-zinc-900 dark:text-zinc-100">
                {title}
              </h3>
              <p className="mt-1 text-base leading-relaxed text-zinc-600 dark:text-zinc-400">
                {text}
              </p>
            </section>
          ))}
        </div>
      </article>

      <NetworkWorkHighlights />
    </div>
  );
}
