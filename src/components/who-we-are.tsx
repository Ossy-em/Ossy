"use client";

const brands = [
  {
    name: "MUA",
    className: "font-serif text-[24px] font-semibold tracking-[-0.05em]",
  },
  {
    name: "TRADRA",
    className: "text-[20px] font-semibold tracking-[-0.07em]",
  },
  {
    name: "AXLY",
    className: "font-mono text-[26px] font-semibold tracking-[-0.08em] uppercase",
  },
  {
    name: "SANTAN",
    className: "text-[18px] font-semibold tracking-[-0.06em]",
  },
  {
    name: "AXIOM",
    className: "text-[24px] font-semibold lowercase tracking-[-0.07em]",
  },
  {
    name: "ADANNE",
    className: "font-serif text-[22px] font-semibold tracking-[-0.05em]",
  },
];

export default function AboutSection() {
  return (
    <section className="w-full px-[20px] py-20 lg:px-[32px] lg:py-32 bg-[var(--theme-bg)] transition-colors duration-300">
      {/* Intro */}
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-3">
          <p className="text-[13px] font-semibold uppercase tracking-wide text-[var(--theme-text)]">
            Who I am
          </p>
        </div>

        <div className="lg:col-span-8 lg:col-start-4">
          <h2 className="max-w-[700px] text-[18px] font-semibold leading-[1.1] tracking-[-0.02em] md:text-[22px] lg:text-[26px] xl:text-[28px] text-[var(--theme-text)]">
            I scope your brand and digital architecture, then design,
            build, and ship it. I stay involved after launch to help you
            grow, so there&apos;s no handoff between strategy, design,
            and development.
          </h2>
        </div>

        <div className="hidden text-right lg:col-span-1 lg:block">
          <span className="text-[14px] font-semibold text-[var(--theme-text)]">01</span>
        </div>
      </div>

      {/* Collaborations */}
      <div className="mt-32 grid grid-cols-1 gap-8 lg:mt-40 lg:grid-cols-12 lg:gap-10">
        <div className="hidden lg:col-span-3 lg:block" />

        <div className="lg:col-span-9 lg:col-start-4">
          <div className="mb-10">
            <div className="mb-3 flex items-center gap-[4px] text-[15px] leading-none text-[var(--theme-text)]">
              <span>★</span>
              <span>★</span>
              <span>★</span>
              <span>★</span>
              <span>★</span>
            </div>

            <p className="text-[16px] font-semibold text-[var(--theme-text)] md:text-[18px]">
              Some of the brands I collaborate with
            </p>
          </div>

          {/* Brand Grid - Updated with your specific gap, aspect ratio, and border radius */}
          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-3">
            {brands.map((brand) => (
              <div
                key={brand.name}
                className="
                  flex
                  aspect-[2.1]
                  items-center
                  justify-center
                  rounded-[8px]
                  bg-[var(--theme-card-bg)]
                  transition-colors
                  duration-300
                  hover:bg-[var(--theme-card-hover)]
                "
              >
                <span className={`text-[var(--theme-text)] ${brand.className}`}>
                  {brand.name}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}