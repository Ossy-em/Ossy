const solutions = [
  "Website redesigns for complex product stories",
  "Brand refreshes ahead of fundraising or category expansion",
  "Design systems that help internal teams ship consistently",
];

export default function SolutionsPage() {
  return (
    <main className="min-h-screen bg-black px-6 py-32 text-white md:px-12">
      <div className="mx-auto flex max-w-5xl flex-col gap-12">
        <p className="text-sm uppercase tracking-[0.3em] text-white/60">
          Solutions
        </p>
        <div className="max-w-3xl space-y-6">
          <h1 className="text-4xl font-medium leading-tight md:text-6xl">
            Tailored design systems for teams moving through a meaningful
            inflection point.
          </h1>
          <p className="text-lg leading-8 text-white/70">
            This page removes the broken route and gives you a clean place to
            grow solution-specific content later.
          </p>
        </div>
        <div className="grid gap-4 md:grid-cols-3">
          {solutions.map((solution) => (
            <article
              key={solution}
              className="rounded-3xl border border-white/10 bg-white/5 p-6"
            >
              <p className="text-base leading-7 text-white/80">{solution}</p>
            </article>
          ))}
        </div>
      </div>
    </main>
  );
}
