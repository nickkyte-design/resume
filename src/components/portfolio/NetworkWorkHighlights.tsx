const highlights = [
  {
    id: "deployment-and-operations",
    title: "Datacenter deployment and operations",
    items: [
      "Coordinated a handoff for a network operations tool and verified its ownership records without changing how the tool worked.",
      "Helped reconcile hardware inventory by checking a disputed location against the installed equipment and sharing the evidence with the team updating the records.",
      "Helped recover a stalled network switch deployment; the switch passed the installation step that had blocked progress.",
    ],
  },
  {
    id: "peering-and-cross-connects",
    title: "Peering and cross-connects",
    items: [
      "Prepared a carrier cross-connect handoff and documented a partner scheduling dependency that affected the deployment.",
      "Helped unblock a peering deployment by identifying an unavailable cross-connect, coordinating a replacement, and returning an unused router port to inventory.",
      "Worked with onsite technicians to order and test a fiber cross-connect before service activation.",
      "Helped bring up a peering link and verified that IPv4 and IPv6 BGP sessions were established.",
      "Prepared cross-connect authorizations and port assignments so a carrier could place its orders.",
      "Flagged a stale circuit inventory record and prepared endpoint details and authorization for a carrier handoff.",
      "Helped resolve a fiber patch-panel allocation blocker by working with onsite technicians and obtaining updated port authorization.",
      "Verified a router-readiness dependency and handed off pending peering work to the person preparing the site.",
      "Documented physically diverse router and patch-panel paths for a peering deployment, along with the dependencies for ordering the cross-connects.",
      "Documented link state and cross-connect records so a network decommission could be planned for a later change window.",
      "Placed and tracked colocation cross-connect orders for network transit deployments.",
    ],
  },
];

export function NetworkWorkHighlights() {
  return (
    <section
      id="network-work-highlights"
      aria-labelledby="network-work-heading"
      className="scroll-mt-24 rounded-2xl border border-zinc-200 bg-white p-6 sm:p-8 dark:border-zinc-800 dark:bg-zinc-900/60"
    >
      <h2
        id="network-work-heading"
        className="text-2xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-50"
      >
        Network work highlights
      </h2>
      <div className="mt-6 space-y-3">
        {highlights.map(({ id, title, items }) => (
          <details
            key={id}
            className="rounded-xl border border-zinc-200 bg-zinc-50 dark:border-zinc-700 dark:bg-zinc-950/50"
          >
            <summary className="cursor-pointer rounded-xl px-4 py-3 font-semibold text-zinc-900 marker:text-teal-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700 dark:text-zinc-100 dark:marker:text-teal-300 dark:focus-visible:outline-teal-300">
              {title}
            </summary>
            <ul id={id} className="list-disc space-y-3 px-9 pb-4 text-sm leading-relaxed text-zinc-700 marker:text-teal-700 dark:text-zinc-300 dark:marker:text-teal-300">
              {items.map((item) => <li key={item}>{item}</li>)}
            </ul>
          </details>
        ))}
      </div>
    </section>
  );
}
