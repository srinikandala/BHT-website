import Image from "next/image";

export default function Cofounder() {
  return (
    <section id="cofounder" className="border-t border-white/10">
      <div className="mx-auto max-w-7xl px-6 py-24 sm:px-8 lg:px-10">
        <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr]">
          <div className="rounded-[2rem] border border-white/10 bg-gradient-to-br from-teal-300/10 via-white/5 to-amber-200/10 p-8">
            <p className="text-sm font-semibold uppercase tracking-[0.25em] text-amber-200/80">
              Cofounder
            </p>
            <h2 className="mt-4 text-3xl font-semibold text-white">
              Srini Kandala is bringing two decades of enterprise engineering
              leadership into a new healthcare-focused chapter.
            </h2>
            <p className="mt-5 text-base leading-7 text-slate-300">
             As a seasoned software executive with a track record across high-growth and enterprise environments, Srini has built a reputation for driving innovation and delivering results at scale. His experience spans cloud platforms, AI/ML, cybersecurity, data infrastructure, and scalable architectures along with the leadership needed to guide high-performing global teams through complex, large-scale transformations.
            He has deep roots in Pacific Northwest, with a passion to make a difference in the healthcare industry.</p>

            <div className="mt-8 rounded-[1.5rem] border border-white/10 bg-slate-950/40 p-5">
              <div className="flex items-center gap-4">
                <div className="relative h-20 w-20 overflow-hidden rounded-full border border-white/10">
                  <Image
                    src="/srini-headshot.jpg"
                    alt="Srini Kandala headshot"
                    fill
                    className="object-cover"
                    sizes="80px"
                  />
                </div>
                <div>
                  <p className="text-lg font-semibold text-white">
                    Srini Kandala
                  </p>
                  <p className="mt-1 text-sm text-slate-300">Cofounder</p>
                  <p className="mt-2 text-xs uppercase tracking-[0.2em] text-teal-200/80">
                    Engineering and technology executive
                  </p>
                </div>
              </div>

              <div className="mt-5 grid gap-3 text-sm text-slate-200">
                <div className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3">
                  20+ years leading global engineering organizations
                </div>
                <div className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3">
                  Deep expertise across Cloud, AI/ML, cybersecurity, and data
                  platforms
                </div>
                <div className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3">
                  Focused on applying enterprise-grade execution to practical
                  healthcare operations
                </div>
              </div>
            </div>
          </div>

          <div className="rounded-[2rem] border border-white/10 bg-slate-950/40 p-8">
            <p className="text-lg leading-8 text-slate-300">
              This venture frames healthcare as the next meaningful challenge
              for Srini&apos;s experience. After years of building and leading
              enterprise-scale software, the opportunity now is to bring that
              same discipline to medical practices that are overwhelmed by
              fragmented workflows, repetitive administration, and outdated task
              management.
            </p>
            <p className="mt-5 text-lg leading-8 text-slate-300">
              This new adventure is rooted in a simple belief: the healthcare
              industry deserves the same quality of software thinking that has
              powered some of the world&apos;s most demanding enterprise
              platforms. The mission is to help smaller practices benefit from
              smarter workflows, modern architecture, and AI systems that are
              useful in the real world.
            </p>
            <p className="mt-5 text-lg leading-8 text-slate-300">
              Whether the challenge is scheduling, patient intake, insurance
              validation, pre-authorizations, or refill routing, the philosophy
              stays consistent: build thoughtfully, align technology with
              operational realities, and use AI to reduce friction while keeping
              people in control of the process.
            </p>
            <p className="mt-5 text-lg leading-8 text-slate-300">
              Srini&apos;s leadership style has always centered on strategic
              alignment, organizational scaling, talent development, and
              customer-focused execution. That foundation now powers a venture
              focused on helping healthcare teams operate more efficiently and
              deliver a better experience for both staff and patients.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
