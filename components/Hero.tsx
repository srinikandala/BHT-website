import Image from "next/image";

const trustItems = [
  "Front office agents for appointments, rescheduling, intake, and patient requests",
  "Back office automation for insurance checks, pre-auth workflows, and refill routing",
  "Human-aware AI systems designed around real staff handoffs and clinic operations",
];

export default function Hero() {
  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-white/10"
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(45,212,191,0.18),transparent_35%),radial-gradient(circle_at_top_right,rgba(251,191,36,0.16),transparent_30%)]" />

      <div className="relative z-10 mx-auto flex min-h-screen max-w-7xl flex-col px-6 pb-16 pt-6 sm:px-8 lg:px-10">
        <header className="flex items-start justify-between gap-6 py-4">
          <div className="flex items-center gap-4">
            <div className="relative h-16 w-16 overflow-hidden sm:h-20 sm:w-20">
              <Image
                src="/BHT-logo-PNG-512px.png"
                alt="Basic Health Tech logo"
                fill
                className="scale-[1.65] object-left object-contain"
                sizes="80px"
                priority
              />
            </div>

            <div className="max-w-md">
              <p className="text-3xl font-semibold leading-tight text-white sm:text-4xl">
                Basic Health Tech
              </p>
              <p className="mt-3 text-sm uppercase tracking-[0.3em] text-teal-200/80">
                Agentic AI for healthcare providers
              </p>
              <p className="mt-2 text-sm text-slate-300">
                basichealthtech.com
              </p>
            </div>
          </div>

          <nav className="hidden items-center gap-6 pt-2 text-sm text-slate-300 md:flex">
            <a className="transition hover:text-white" href="#capabilities">
              Capabilities
            </a>
            <a className="transition hover:text-white" href="#how-it-works">
              Process
            </a>
            <a className="transition hover:text-white" href="#experience">
              Work Done
            </a>
            <a className="transition hover:text-white" href="#cofounder">
              Cofounder
            </a>
          </nav>
        </header>

        <div className="grid flex-1 items-center gap-12 py-12 lg:grid-cols-[1.1fr_0.9fr] lg:py-20">
          <div className="max-w-3xl">
            <div className="inline-flex items-center rounded-full border border-teal-400/20 bg-teal-300/10 px-4 py-2 text-xs font-medium uppercase tracking-[0.2em] text-teal-100">
              AI-driven workflow systems for modern medical practices
            </div>

            <h1 className="mt-8 max-w-4xl text-5xl font-semibold leading-tight text-white sm:text-6xl">
              Custom AI agentic workflows for the front office and back office
              of growing medical practices.
            </h1>

            <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300">
              We build practical software and AI-driven workflow systems that
              help clinics manage appointments, patient intake, insurance
              validation, authorizations, prescription routing, and the many
              repetitive tasks that slow teams down.
            </p>

            <div className="mt-8 flex flex-col gap-4 sm:flex-row">
              <a
                href="#footer"
                className="inline-flex items-center justify-center rounded-full bg-amber-300 px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-amber-200"
              >
                Talk About Your Workflow
              </a>
              <a
                href="#capabilities"
                className="inline-flex items-center justify-center rounded-full border border-white/15 bg-white/5 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
              >
                Explore Capabilities
              </a>
            </div>

            <div className="mt-10 grid gap-3 text-sm text-slate-200 sm:grid-cols-3">
              {trustItems.map((item) => (
                <div
                  key={item}
                  className="rounded-2xl border border-white/10 bg-white/5 px-4 py-4 backdrop-blur"
                >
                  {item}
                </div>
              ))}
            </div>
          </div>

          <div className="relative">
            <div className="absolute -inset-6 rounded-[2rem] bg-gradient-to-br from-teal-300/20 via-transparent to-amber-200/10 blur-2xl" />
            <div className="relative space-y-5 rounded-[2rem] border border-white/10 bg-slate-900/80 p-6 shadow-2xl shadow-slate-950/40 backdrop-blur">
              <div className="rounded-[1.75rem] border border-white/10 bg-white/95 p-4 shadow-lg shadow-slate-950/20">
                <div className="relative mx-auto h-40 w-full max-w-md">
                  <Image
                    src="/BHT-logo-PNG-512px.png"
                    alt="Basic Health Technology logo"
                    fill
                    className="object-contain"
                    sizes="(max-width: 1024px) 100vw, 420px"
                    priority
                  />
                </div>
              </div>

              <div className="rounded-[2rem] border border-white/10 bg-slate-950/50 p-6">
                <div className="flex items-center justify-between border-b border-white/10 pb-4">
                  <div>
                    <p className="text-xs uppercase tracking-[0.25em] text-teal-200/80">
                      Sample Workflow View
                    </p>
                    <h2 className="mt-2 text-xl font-semibold text-white">
                      AI operations dashboard
                    </h2>
                  </div>
                  <div className="rounded-full border border-emerald-400/20 bg-emerald-300/10 px-3 py-1 text-xs font-medium text-emerald-200">
                    Live assistance
                  </div>
                </div>

                <div className="mt-6 space-y-4">
                  <div className="rounded-2xl bg-slate-800/90 p-4">
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <p className="text-sm font-medium text-white">
                          Referral intake triage
                        </p>
                        <p className="mt-1 text-sm text-slate-400">
                          Incoming patient requests are categorized, routed, and
                          queued for the right next action.
                        </p>
                      </div>
                      <span className="rounded-full bg-teal-300/10 px-3 py-1 text-xs text-teal-100">
                        Agent active
                      </span>
                    </div>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                      <p className="text-sm text-slate-400">Tasks handled</p>
                      <p className="mt-2 text-3xl font-semibold text-white">
                        24/7
                      </p>
                      <p className="mt-2 text-sm text-slate-300">
                        Scheduling, intake guidance, insurance checks, and
                        follow-up prompts.
                      </p>
                    </div>
                    <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                      <p className="text-sm text-slate-400">Team model</p>
                      <p className="mt-2 text-3xl font-semibold text-white">
                        AI + staff
                      </p>
                      <p className="mt-2 text-sm text-slate-300">
                        Automation where it helps, human control where it
                        matters.
                      </p>
                    </div>
                  </div>

                  <div className="rounded-2xl border border-dashed border-amber-200/30 bg-amber-100/5 p-4">
                    <p className="text-sm font-medium text-amber-100">
                      Built for practices that need better workflows without
                      replacing every system they already use.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
