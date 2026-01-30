export default function Projects() {
  return (
    <section className="bg-black px-6 py-20 md:py-28">
      <div className="mx-auto max-w-6xl">
        <div className="mb-12">
          <span className="mb-2 block text-xs font-medium uppercase tracking-wider text-neutral-500">
            Selected Works
          </span>
          <h2 className="text-3xl font-bold tracking-tight text-white md:text-4xl">
            Lab Archives
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {/* Project 1 - Featured Large */}
          <article className="group relative overflow-hidden rounded-xl border border-zinc-800 bg-zinc-900 p-8 transition-all duration-200 hover:-translate-y-1 hover:border-emerald-500/50 md:col-span-2 md:p-10">
            <div
              className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-emerald-500/10 blur-3xl transition-opacity group-hover:opacity-100"
              aria-hidden
            />
            <div className="relative">
              <h3 className="mb-3 text-2xl font-bold text-white md:text-3xl">
                OZE Logic Core
              </h3>
              <p className="mb-6 max-w-xl text-neutral-400">
                AI-powered structural load calculator for renewable energy
                systems.
              </p>
              <div className="flex flex-wrap gap-2">
                {["Python", "Next.js", "Physics Engine"].map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-zinc-700 bg-zinc-800/80 px-3 py-1 text-xs font-medium text-neutral-300"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </article>

          {/* Project 2 - Medium */}
          <article className="group flex flex-col rounded-xl border border-zinc-800 bg-zinc-900 p-8 transition-all duration-200 hover:-translate-y-1 hover:border-blue-500 md:col-span-1">
            <h3 className="mb-6 text-xl font-bold text-white">
              Automated Lead Response
            </h3>
            <div className="mt-auto flex flex-wrap gap-2">
              {["Make.com", "OpenAI API"].map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-zinc-700 bg-zinc-800/80 px-3 py-1 text-xs font-medium text-neutral-300"
                >
                  {tag}
                </span>
              ))}
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
