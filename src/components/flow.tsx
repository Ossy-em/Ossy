const steps = [
  {
    id: "01",
    title: "Discovery",
    description: "Aligning on goals, mapping the architecture, and defining the strategic foundation.",
    // Tallest and narrowest
    dimensions: "lg:flex-[2] lg:h-[70vh] lg:min-h-[450px]", 
  },
  {
    id: "02",
    title: "Design",
    description: "Crafting the visual identity, UI/UX, and motion guidelines for a distinctive presence.",
    // Shorter and wider
    dimensions: "lg:flex-[2.5] lg:h-[60vh] lg:min-h-[380px]",
  },
  {
    id: "03",
    title: "Build",
    description: "Developing robust, scalable headless architecture with precise attention to performance.",
    // Shorter and wider
    dimensions: "lg:flex-[3] lg:h-[50vh] lg:min-h-[320px]",
  },
  {
    id: "04",
    title: "Launch",
    description: "Rigorous quality assurance, deployment, and ongoing optimization to ensure sustained growth.",
    // Shortest and widest
    dimensions: "lg:flex-[4] lg:h-[40vh] lg:min-h-[260px]",
  },
];

export default function FlowSection() {
  return (
    <section className="w-full px-[20px] py-20 lg:px-[32px] lg:py-24 bg-[var(--theme-bg)]">
      
      {/* =====================================================
          HEADER 
      ===================================================== */}
      <div className="flex flex-col lg:flex-row justify-between items-start mb-16 lg:mb-24">
        
        <div className="flex items-start">
          <h2 className="text-[40px] md:text-[48px] lg:text-[56px] xl:text-[64px] font-bold leading-[0.85] tracking-[-0.04em] uppercase text-[var(--theme-text)]">
            FLOW
          </h2>
          <sup className="ml-2 mt-1 md:mt-2 text-[12px] md:text-[14px] font-bold text-[var(--theme-text)]">
            (04)
          </sup>
        </div>

        <p className="max-w-[300px] text-[16px] md:text-[18px] font-bold leading-[1.3] mt-6 lg:mt-3 tracking-[-0.02em] text-[var(--theme-text)]">
          A streamlined, four-phase process designed to move from concept to a highly engineered reality.
        </p>

      </div>

      {/* =====================================================
          PROGRESSION CARDS (Descending Staircase, Centered Text)
      ===================================================== */}
      {/* Changed to lg:items-end so they anchor to the bottom and step down from the top */}
      <div className="flex flex-col lg:flex-row lg:items-end gap-4 lg:gap-5 w-full">
        {steps.map((step) => (
          <div 
            key={step.id} 
            className={`
              flex flex-col items-center justify-center text-center w-full p-6 lg:p-8 
              rounded-[14px] border border-[var(--theme-card-border)] bg-[var(--theme-card-bg)] 
              transition-colors duration-300 hover:bg-[var(--theme-card-hover)]
              ${step.dimensions}
            `}
          >
            <span className="text-[12px] md:text-[13px] font-bold text-[var(--theme-text)] block mb-6">
              {step.id}
            </span>
            
            <h3 className="text-[15px] md:text-[16px] lg:text-[18px] font-bold tracking-[-0.01em] uppercase text-[var(--theme-text)] mb-3">
              {step.title}
            </h3>
            
            <p className="text-[13px] md:text-[14px] font-bold leading-[1.4] text-[var(--theme-text)] max-w-[280px]">
              {step.description}
            </p>
            
          </div>
        ))}
      </div>

    </section>
  );
}