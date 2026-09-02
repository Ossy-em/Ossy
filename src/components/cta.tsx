export default function Cta() {
  return (
    <section className="flex min-h-[75vh] w-full items-center justify-center bg-white px-5 py-20 text-black md:px-8 md:py-24">
      <div className="flex w-full max-w-[720px] flex-col items-center text-center">

        {/* Eyebrow */}
        <p className="mb-5 text-xs font-medium tracking-[-0.02em] md:text-sm">
          HAVE SOMETHING IN MIND?
        </p>

        {/* Heading */}
        <h2 className="max-w-[700px] text-[42px] font-bold leading-[0.9] tracking-[-0.065em] sm:text-[50px] md:text-[62px] lg:text-[70px]">
          LET&apos;S BUILD SOMETHING THAT MATTERS
        </h2>

        {/* Description */}
        <p className="mt-7 max-w-[420px] text-sm font-medium leading-[1.25] tracking-[-0.02em] text-black/70 md:text-base">
          Tell me what you&apos;re working on and I&apos;ll get back to you
          with a clear direction, scope, and next steps.
        </p>

        {/* CTA */}
        <a
          href="/contact"
          className="group mt-7 inline-flex items-center gap-4 rounded-full bg-black px-6 py-3.5 text-xs font-medium text-white transition-transform duration-300 hover:scale-[1.03]"
        >
          <span>START A PROJECT</span>

          <span className="text-base leading-none transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1">
            ↗
          </span>
        </a>

      </div>
    </section>
  );
}