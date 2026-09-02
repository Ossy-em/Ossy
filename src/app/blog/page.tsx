const posts = [
  "What makes a B2B homepage feel credible in under ten seconds",
  "How to evolve a brand without losing the trust it already earned",
  "Designing service websites with product-level clarity",
];

export default function BlogPage() {
  return (
    <main className="min-h-screen bg-black px-6 py-32 text-white md:px-12">
      <div className="mx-auto flex max-w-5xl flex-col gap-12">
        <p className="text-sm uppercase tracking-[0.3em] text-white/60">
          Blog
        </p>
        <div className="max-w-3xl space-y-6">
          <h1 className="text-4xl font-medium leading-tight md:text-6xl">
            Notes on brand systems, web craft, and the small choices that shape
            a stronger first impression.
          </h1>
          <p className="text-lg leading-8 text-white/70">
            The route is now live, with placeholder content that can be swapped
            for a CMS or article list later.
          </p>
        </div>
        <div className="grid gap-4">
          {posts.map((post) => (
            <article
              key={post}
              className="rounded-3xl border border-white/10 bg-white/5 p-6"
            >
              <p className="text-xl leading-8 text-white/90">{post}</p>
            </article>
          ))}
        </div>
      </div>
    </main>
  );
}
