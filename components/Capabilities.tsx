const capabilities = [
  {
    title: "Patient intake and scheduling",
    description:
      "Support appointment booking, rescheduling, reminders, and intake coordination with guided AI workflows that keep staff in control.",
  },
  {
    title: "Medical history and intake support",
    description:
      "Help patients respond to intake questions, gather medical history details, and complete required forms with less back-and-forth.",
  },
  {
    title: "Insurance validation",
    description:
      "Validate coverage details and route exceptions quickly so front desk and billing teams spend less time chasing basic eligibility questions.",
  },
  {
    title: "Pre-authorization workflows",
    description:
      "Coordinate authorization steps, keep requests moving, and surface missing information before it becomes a delay.",
  },
  {
    title: "Prescription refill routing",
    description:
      "Direct refill requests to the correct team, apply business rules, and reduce the manual sorting that burns staff time.",
  },
  {
    title: "Practice-specific agent workflows",
    description:
      "Every practice is different. We tailor the app, prompts, routing rules, and escalation logic around your existing workflow.",
  },
];

export default function Capabilities() {
  return (
    <section id="capabilities" className="mx-auto max-w-7xl px-6 py-24 sm:px-8 lg:px-10">
      <div className="max-w-3xl">
        <p className="text-sm font-semibold uppercase tracking-[0.25em] text-teal-200/80">
          Capabilities
        </p>
        <h2 className="mt-4 text-3xl font-semibold text-white sm:text-4xl">
          Built for the repetitive, high-friction work that slows medical
          practices down.
        </h2>
        <p className="mt-5 text-lg leading-8 text-slate-300">
          The goal is not generic AI. The goal is dependable operations support
          that reduces admin load, tightens handoffs, and helps your team stay
          ahead of patient and payer demand.
        </p>
      </div>

      <div className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {capabilities.map((item) => (
          <article
            key={item.title}
            className="group rounded-[1.75rem] border border-white/10 bg-white/5 p-6 transition hover:-translate-y-1 hover:border-teal-300/30 hover:bg-white/10"
          >
            <div className="h-10 w-10 rounded-2xl bg-gradient-to-br from-teal-300/30 to-amber-200/20" />
            <h3 className="mt-6 text-xl font-semibold text-white">
              {item.title}
            </h3>
            <p className="mt-3 text-base leading-7 text-slate-300">
              {item.description}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}
