export default function Footer() {
  return (
    <footer id="footer" className="border-t border-white/10">
      <div className="mx-auto max-w-7xl px-6 py-16 sm:px-8 lg:px-10">
        <div className="flex flex-col gap-10 rounded-[2rem] border border-white/10 bg-white/5 p-8 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-[0.25em] text-teal-200/80">
              Let&apos;s Make This Real
            </p>
            <h2 className="mt-4 text-3xl font-semibold text-white">
              Ready to modernize the workflows your team deals with every day?
            </h2>
            <p className="mt-4 text-base leading-7 text-slate-300">
              We help medical practices build practical software and AI-assisted
              workflows for scheduling, intake, coverage checks,
              pre-authorizations, refill routing, and the operational work that
              sits between patients, staff, and payers.
            </p>
          </div>

          <div className="flex flex-col gap-3 text-sm text-slate-300">
            <a
              className="inline-flex items-center justify-center rounded-full bg-teal-300 px-6 py-3 font-semibold text-slate-950 transition hover:bg-teal-200"
              href="mailto:info@basichealthtech.com"
            >
              info@basichealthtech.com
            </a>
            <a className="text-center transition hover:text-white" href="#top">
              Back to top
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
