import { ArrowDown, ArrowRight, ClipboardList, Layers3, NotebookPen } from "lucide-react";

const queue = [
  { name: "Verify an uplink", lane: "Field work", state: "Needs review", tone: "border-amber-500/40 bg-amber-400/10 text-amber-200" },
  { name: "Review a change record", lane: "Engineering", state: "In progress", tone: "border-sky-500/40 bg-sky-400/10 text-sky-200" },
  { name: "Document a completed check", lane: "Reporting", state: "Ready to report", tone: "border-teal-500/40 bg-teal-400/10 text-teal-200" },
];

const workflow = [
  { title: "Capture", text: "Record the work, its current state, and who owns the next action.", icon: ClipboardList },
  { title: "Prioritize", text: "Start with the view that fits the work: field queue, deployment ownership, or reporting.", icon: Layers3 },
  { title: "Hand off", text: "Separate what changed from what still needs attention on the next shift.", icon: NotebookPen },
];

function MockWindow({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="min-w-0 overflow-hidden rounded-2xl border border-slate-700 bg-slate-950 text-slate-100 shadow-lg">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-700 bg-slate-900 px-4 py-3">
        <span className="flex items-center gap-2 text-sm font-semibold">
          <span aria-hidden="true" className="size-2 rounded-full bg-teal-300" />
          {title}
        </span>
        <span className="font-mono text-[0.65rem] uppercase tracking-wider text-slate-300">Fictional data</span>
      </div>
      {children}
    </div>
  );
}

export function OperationsWorkbench() {
  return (
    <article
      id="operations-workbench"
      aria-labelledby="operations-workbench-title"
      className="scroll-mt-24 overflow-hidden rounded-3xl border border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-900/60"
    >
      <header className="border-b border-zinc-200 bg-gradient-to-br from-teal-50 via-white to-sky-50 p-6 sm:p-8 dark:border-zinc-800 dark:from-teal-950/40 dark:via-zinc-950 dark:to-slate-900">
        <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-teal-800 dark:text-teal-300">Case study / Product engineering</p>
        <h2 id="operations-workbench-title" className="mt-3 max-w-xl text-3xl font-semibold tracking-tight text-zinc-950 sm:text-4xl dark:text-white">
          A shared workbench for network operations
        </h2>
        <p className="mt-3 max-w-xl text-base leading-relaxed text-zinc-700 dark:text-zinc-300">
          A web app that gave deployment teams one place to track open work, clarify ownership, and prepare reports for the next shift.
        </p>
        <p className="mt-5 inline-flex rounded-full border border-teal-700/30 bg-white/80 px-3 py-1 text-sm font-semibold text-teal-900 dark:border-teal-300/30 dark:bg-teal-950/60 dark:text-teal-200">
          My role: Lead contributor
        </p>
      </header>

      <div className="space-y-8 p-6 sm:p-8">
        <div className="grid gap-5 sm:grid-cols-2">
          <section>
            <h3 className="font-semibold text-zinc-950 dark:text-white">The problem</h3>
            <p className="mt-2 text-sm leading-relaxed text-zinc-700 dark:text-zinc-300">
              A technician needs to know what to check next. An engineer needs to know who owns a deployment task. The next shift needs both answers without rereading the whole day&apos;s notes.
            </p>
          </section>
          <section>
            <h3 className="font-semibold text-zinc-950 dark:text-white">My contribution</h3>
            <p className="mt-2 text-sm leading-relaxed text-zinc-700 dark:text-zinc-300">
              I was a lead contributor on the shared app. I built reporting date filters and paginated ticket views, and implemented role-aware navigation. Technicians could start with open work, engineers with deployment ownership, and direct links still opened the intended view.
            </p>
          </section>
        </div>

        <figure>
          <div className="grid items-start gap-4 lg:grid-cols-[1.15fr_1fr]">
            <MockWindow title="Work queue">
              <ul className="divide-y divide-slate-800 px-4">
                {queue.map(({ name, lane, state, tone }) => (
                  <li key={name} className="flex flex-wrap items-start justify-between gap-2 py-3">
                    <div>
                      <p className="text-sm font-medium">{name}</p>
                      <p className="mt-0.5 text-xs text-slate-300">{lane}</p>
                    </div>
                    <span className={`rounded-full border px-2 py-0.5 text-xs ${tone}`}>{state}</span>
                  </li>
                ))}
              </ul>
            </MockWindow>
            <MockWindow title="Shift brief">
              <dl className="space-y-3 p-4 text-sm">
                <div className="border-l-2 border-teal-300 pl-3">
                  <dt className="font-semibold text-teal-200">Completed</dt>
                  <dd className="mt-1 text-slate-200">A completed check is ready to include in the report.</dd>
                </div>
                <div className="border-l-2 border-amber-300 pl-3">
                  <dt className="font-semibold text-amber-200">Carry forward</dt>
                  <dd className="mt-1 text-slate-200">The next shift still needs to verify the uplink.</dd>
                </div>
              </dl>
            </MockWindow>
          </div>
          <figcaption className="mt-3 text-sm text-zinc-600 dark:text-zinc-400">
            Original mockups with invented tasks and statuses, not screenshots of the real app.
          </figcaption>
        </figure>

        <figure aria-labelledby="workbench-flow-title">
          <h3 id="workbench-flow-title" className="font-semibold text-zinc-950 dark:text-white">From an open item to the next shift</h3>
          <ol className="mt-4 grid gap-5 sm:grid-cols-3">
            {workflow.map(({ title, text, icon: Icon }, index) => (
              <li key={title} className="relative rounded-xl border border-zinc-200 bg-zinc-50 p-4 dark:border-zinc-700 dark:bg-zinc-950/60">
                <Icon aria-hidden="true" className="size-5 text-teal-800 dark:text-teal-300" />
                <p className="mt-2 text-sm font-semibold text-zinc-950 dark:text-white">{title}</p>
                <p className="mt-1 text-sm leading-relaxed text-zinc-700 dark:text-zinc-300">{text}</p>
                {index < workflow.length - 1 && (
                  <>
                    <ArrowRight aria-hidden="true" className="absolute top-5 -right-[1.15rem] hidden size-4 text-teal-700 sm:block dark:text-teal-300" />
                    <ArrowDown aria-hidden="true" className="absolute -bottom-[1.15rem] left-4 size-4 text-teal-700 sm:hidden dark:text-teal-300" />
                  </>
                )}
              </li>
            ))}
          </ol>
          <figcaption className="mt-3 text-sm text-zinc-600 dark:text-zinc-400">Illustrative workflow, not a diagram of the production system.</figcaption>
        </figure>
      </div>
    </article>
  );
}
