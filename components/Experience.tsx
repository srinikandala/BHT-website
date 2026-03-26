const highlights = [
  "Custom workflow apps shaped around the way small and midsize medical practices actually operate",
  "AI agents designed to assist staff, route work intelligently, and keep exceptions visible",
  "Modern React-based interfaces built to feel clear, fast, and mobile-friendly",
];

const engagementCards = [
  {
    title: "Patient intake and scheduling automation",
    label: "Front office",
    description:
      "Example engagements include helping practices manage appointment requests, rescheduling, intake reminders, medical-history follow-up, and guided form completion with less manual coordination.",
  },
  {
    title: "Insurance verification and pre-auth workflows",
    label: "Back office",
    description:
      "We build tools and agentic workflows that validate coverage, organize payer follow-up, surface missing details early, and keep authorization work moving through the right queue.",
  },
  {
    title: "Prescription refill routing and task orchestration",
    label: "Operations",
    description:
      "Refill requests, inbox messages, and shared-team tasks can be routed to the right person with clear next steps, reducing the chaos that comes from fragmented handoffs.",
  },
];

export default function Experience() {
  return (
    <section
      id="experience"
      className="mx-auto max-w-7xl px-6 py-24 sm:px-8 lg:px-10"
    >
      <div className="grid gap-12 lg:grid-cols-[0.95fr_1.05fr]">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-teal-200/80">
            Work Done
          </p>
          <h2 className="mt-4 text-3xl font-semibold text-white sm:text-4xl">
            Representative work focused on the tasks that slow practices down
            every day.
          </h2>
          <p className="mt-5 text-lg leading-8 text-slate-300">
            This is the kind of work we are built to do: identify repetitive
            operational friction, design a more intelligent workflow, and
            deliver software that helps front-office and back-office teams move
            faster with more clarity.
          </p>

          <div className="mt-8 space-y-4">
            {highlights.map((item) => (
              <div
                key={item}
                className="rounded-2xl border border-white/10 bg-white/5 px-5 py-4 text-slate-200"
              >
                {item}
              </div>
            ))}
          </div>
        </div>

        <div className="grid gap-5">
          {engagementCards.map((card) => (
            <article
              key={card.title}
              className="rounded-[1.75rem] border border-white/10 bg-gradient-to-br from-white/10 to-white/5 p-6"
            >
              <div className="inline-flex rounded-full border border-amber-200/20 bg-amber-200/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-amber-100">
                {card.label}
              </div>
              <h3 className="mt-5 text-xl font-semibold text-white">
                {card.title}
              </h3>
              <p className="mt-3 text-base leading-7 text-slate-300">
                {card.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
