const steps = [
  {
    number: "01",
    title: "Map the current workflow",
    description:
      "We learn how your practice actually runs today, including scheduling pain points, intake gaps, payer delays, and the places your team loses time.",
  },
  {
    number: "02",
    title: "Design the agentic process",
    description:
      "We create a right-sized automation layer with AI agents, routing logic, staff review checkpoints, and practical safeguards for medical-office workflows.",
  },
  {
    number: "03",
    title: "Launch, refine, and support",
    description:
      "After rollout, we keep tuning prompts, task logic, integrations, and escalation paths so the system becomes more helpful over time.",
  },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="border-y border-white/10 bg-white/5">
      <div className="mx-auto max-w-7xl px-6 py-24 sm:px-8 lg:px-10">
        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.25em] text-amber-200/80">
              How It Works
            </p>
            <h2 className="mt-4 text-3xl font-semibold text-white sm:text-4xl">
              A simple delivery process focused on usable results, not buzzwords.
            </h2>
            <p className="mt-5 text-lg leading-8 text-slate-300">
              Small and midsize practices do not need a six-month transformation
              program. They need a partner who can spot repetitive work in the
              front office and back office, design practical automation, and
              deliver something the team will actually use.
            </p>
          </div>

          <div className="space-y-5">
            {steps.map((step) => (
              <div
                key={step.number}
                className="rounded-[1.75rem] border border-white/10 bg-slate-950/40 p-6"
              >
                <div className="flex items-start gap-5">
                  <div className="rounded-2xl border border-teal-300/20 bg-teal-300/10 px-4 py-3 text-sm font-semibold text-teal-100">
                    {step.number}
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-white">
                      {step.title}
                    </h3>
                    <p className="mt-3 text-base leading-7 text-slate-300">
                      {step.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
