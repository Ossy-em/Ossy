const projectHighlights = [
  "Identity systems for ambitious B2B teams.",
  "Marketing sites that feel editorial and convert like product surfaces.",
  "Design partnerships that keep the brand sharp after launch.",
];

export default function ProjectsPage() {
  return (
    <main className="min-h-screen bg-black px-6 py-32 text-white md:px-12">
      <div className="mx-auto flex max-w-5xl flex-col gap-12">
        <p className="text-sm uppercase tracking-[0.3em] text-white/60">
          Projects
        </p>
        <div className="max-w-3xl space-y-6">
          <h1 className="text-4xl font-medium leading-tight md:text-6xl">
            Selected work for teams that want their digital presence to feel
            as considered as the product behind it.
          </h1>
          <p className="text-lg leading-8 text-white/70">
            This route is now in place so navigation resolves correctly while
            the full case study experience is being built.
          </p>
        </div>
        <div className="grid gap-4 md:grid-cols-3">
          {projectHighlights.map((item) => (
            <article
              key={item}
              className="rounded-3xl border border-white/10 bg-white/5 p-6"
            >
              <p className="text-base leading-7 text-white/80">{item}</p>
            </article>
          ))}
        </div>
      </div>
    </main>
  );
}
