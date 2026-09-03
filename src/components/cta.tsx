"use client";

import { TextEffect } from "../components/ui/text-effect";

export default function Cta() {
  return (
    <section className="flex min-h-[75vh] w-full items-center justify-center bg-[var(--theme-bg)] px-[20px] py-20 md:px-[32px] md:py-24">
      <div className="flex w-full max-w-[720px] flex-col items-center text-center">

        <p className="mb-5 text-[12px] md:text-[14px] font-bold tracking-[-0.02em] text-[var(--theme-text)] uppercase">
          HAVE SOMETHING IN MIND?
        </p>

        {/* TextEffect wrapping the main H2 with a slide animation and 0.5s delay */}
        <TextEffect 
          as="h2"
          per="word"
          preset="slide"
          delay={0.5}
          className="max-w-[700px] text-[40px] md:text-[48px] lg:text-[56px] xl:text-[64px] font-bold leading-[0.85] tracking-[-0.04em] text-[var(--theme-text)] uppercase"
        >
          LET'S BUILD SOMETHING THAT MATTERS
        </TextEffect>

        <p className="mt-7 max-w-[420px] text-[14px] md:text-[16px] font-bold leading-[1.3] tracking-[-0.02em] text-[var(--theme-text)]">
          Tell me what you're working on and I'll get back to you
          with a clear direction, scope, and next steps.
        </p>

        <a
          href="/contact"
          className="group mt-8 inline-flex items-center gap-4 rounded-full bg-[var(--theme-text)] px-6 py-3.5 text-[13px] md:text-[14px] font-bold text-[var(--theme-bg)] transition-transform duration-300 hover:scale-[1.03]"
        >
          <span>START A PROJECT</span>

          <span className="text-[16px] leading-none transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1">
            ↗
          </span>
        </a>

      </div>
    </section>
  );
}