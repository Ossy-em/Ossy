const contactDetails = [
  "hello@ossy.studio",
  "Typical kickoff in 1-2 weeks",
  "Available for brand, web, and ongoing design engagements",
];

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-black px-6 py-32 text-white md:px-12">
      <div className="mx-auto flex max-w-5xl flex-col gap-12">
        <p className="text-sm uppercase tracking-[0.3em] text-white/60">
          Contact
        </p>
        <div className="max-w-3xl space-y-6">
          <h1 className="text-4xl font-medium leading-tight md:text-6xl">
            Let&apos;s build a brand presence that feels sharp, confident, and
            unmistakably yours.
          </h1>
          <p className="text-lg leading-8 text-white/70">
            The missing contact route is now defined, so every existing CTA to
            `/contact` resolves correctly.
          </p>
        </div>
        <div className="grid gap-4 md:grid-cols-3">
          {contactDetails.map((detail) => (
            <div
              key={detail}
              className="rounded-3xl border border-white/10 bg-white/5 p-6 text-base text-white/85"
            >
              {detail}
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
