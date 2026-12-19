"use client";

import { useId, useState, useSyncExternalStore } from "react";

const statusStyles = {
  Queued: { line: "#64748b", text: "text-slate-300" },
  Checking: { line: "#38bdf8", text: "text-sky-300" },
  Verified: { line: "#5eead4", text: "text-teal-300" },
  Retrying: { line: "#fbbf24", text: "text-amber-300" },
  Inconclusive: { line: "#fbbf24", text: "text-amber-300" },
} as const;

type CheckStatus = keyof typeof statusStyles;

const checkpoints = ["Console A", "Console B", "Console C"] as const;

const steps = [
  {
    label: "Queue",
    headline: "Check before handing off",
    explanation: "Each console check can run independently. There is no need to wait for one to finish before starting another.",
    checks: ["Queued", "Queued", "Queued"],
  },
  {
    label: "Parallel",
    headline: "Run independent checks together",
    explanation: "Start the checks in parallel so a slow response does not hold up the rest of the queue.",
    checks: ["Checking", "Checking", "Checking"],
  },
  {
    label: "Retry",
    headline: "Retry the unclear result",
    explanation: "Two results are verified. Retry the unclear check without repeating the ones that already passed.",
    checks: ["Verified", "Verified", "Retrying"],
  },
  {
    label: "Handoff",
    headline: "Handoff paused",
    explanation: "The last check is still inconclusive. Keep the verified results and flag the unresolved check for human review. Do not mark the batch ready.",
    checks: ["Verified", "Verified", "Inconclusive"],
  },
] as const satisfies ReadonlyArray<{
  label: string;
  headline: string;
  explanation: string;
  checks: readonly [CheckStatus, CheckStatus, CheckStatus];
}>;

const subscribe = () => () => {};

export function DecisionReplay() {
  const [activeStep, setActiveStep] = useState(0);
  const interactive = useSyncExternalStore(subscribe, () => true, () => false);
  const id = useId();
  const step = steps[activeStep];
  const checks: readonly CheckStatus[] = step.checks;

  return (
    <section
      aria-labelledby={`${id}-heading`}
      className="overflow-hidden rounded-3xl border border-slate-700 bg-slate-950 text-slate-50 shadow-xl shadow-slate-950/10"
    >
      <div className="border-b border-slate-700 bg-gradient-to-br from-slate-900 to-slate-950 px-5 py-7 sm:px-8 sm:py-9">
        <p className="font-mono text-xs font-semibold uppercase tracking-[0.24em] text-sky-300">
          The Handoff / Decision Replay
        </p>
        <h2 id={`${id}-heading`} className="mt-3 max-w-xl text-3xl font-semibold tracking-tight sm:text-4xl">
          A check that won&apos;t turn green.
        </h2>
        <p className="mt-3 max-w-lg text-sm leading-relaxed text-slate-300 sm:text-base">
          Follow a simulated console check from the queue to a human decision. The network and results are fictional; nothing connects to real equipment.
        </p>
      </div>

      <div className="space-y-6 px-5 py-6 sm:px-8 sm:py-7">
        <div aria-label="Replay steps" role="group" className="grid grid-cols-2 gap-2 sm:grid-cols-4">
          {steps.map(({ label }, index) => (
            <button
              key={label}
              type="button"
              aria-controls={`${id}-result`}
              aria-pressed={activeStep === index}
              disabled={!interactive}
              onClick={() => setActiveStep(index)}
              className="min-h-11 rounded-lg border border-slate-600 px-3 py-2 text-sm font-semibold text-slate-200 hover:bg-slate-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-300 aria-pressed:border-sky-300 aria-pressed:bg-sky-300 aria-pressed:text-slate-950 disabled:cursor-default"
            >
              {label}
            </button>
          ))}
        </div>
        <noscript>
          <p className="text-sm text-slate-300">The replay needs JavaScript. The written case study follows below.</p>
        </noscript>

        <div className="grid items-start gap-5 md:grid-cols-2">
          <div className="rounded-xl border border-slate-700 bg-slate-900 p-4">
            <svg viewBox="0 0 300 116" className="mb-3 block w-full" aria-hidden="true" focusable="false">
              <text x="18" y="29" fill="#cbd5e1" fontFamily="monospace" fontSize="14">CHECKS</text>
              <circle cx="28" cy="58" r="7" fill="#38bdf8" />
              {checks.map((status, index) => {
                const end = 20 + index * 38;
                const color = statusStyles[status].line;
                return (
                  <g key={checkpoints[index]}>
                    <path
                      d={`M 43 58 H 93 C 123 58 132 ${end} 170 ${end} H 263`}
                      fill="none"
                      stroke={color}
                      strokeDasharray={status === "Inconclusive" || status === "Retrying" ? "6 4" : undefined}
                      strokeWidth="3"
                      className="motion-safe:transition-colors motion-safe:duration-300"
                    />
                    <circle cx="276" cy={end} r="5" fill={color} className="motion-safe:transition-colors motion-safe:duration-300" />
                  </g>
                );
              })}
            </svg>
            <ul aria-label="Simulated console results" className="divide-y divide-slate-700 border-t border-slate-700 font-mono text-xs sm:text-sm">
              {checks.map((status, index) => (
                <li key={checkpoints[index]} className="flex justify-between gap-2 py-2">
                  <span className="text-slate-200">{checkpoints[index]}</span>
                  <span className={statusStyles[status].text}>{status}</span>
                </li>
              ))}
            </ul>
          </div>

          <div id={`${id}-result`} role="status" className="min-h-32 rounded-xl border border-slate-700 bg-slate-900 p-4 sm:p-5">
            <p className="font-mono text-xs uppercase tracking-wider text-slate-300">Decision</p>
            <p className={`mt-2 text-xl font-semibold ${checks.includes("Inconclusive") ? "text-amber-300" : "text-sky-200"}`}>
              {step.headline}
            </p>
            <p className="mt-2 text-sm leading-relaxed text-slate-200">{step.explanation}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
