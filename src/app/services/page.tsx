const services = [
  "Brand strategy and positioning",
  "Visual identity and systems",
  "High-performance marketing websites",
  "Ongoing design support",
];

export default function ServicesPage() {
  return (
    <main className="min-h-screen bg-black px-6 py-32 text-white md:px-12">
      <div className="mx-auto flex max-w-5xl flex-col gap-12">
        <p className="text-sm uppercase tracking-[0.3em] text-white/60">
          Services
        </p>
        <div className="max-w-3xl space-y-6">
          <h1 className="text-4xl font-medium leading-tight md:text-6xl">
            Strategy, identity, and web execution for B2B companies that need
            more than a pretty launch.
          </h1>
          <p className="text-lg leading-8 text-white/70">
            The route exists now so the navigation works; the service detail
            modules can be expanded on top of this foundation.
          </p>
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          {services.map((service) => (
            <div
              key={service}
              className="rounded-3xl border border-white/10 bg-white/5 p-6 text-lg text-white/85"
            >
              {service}
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
