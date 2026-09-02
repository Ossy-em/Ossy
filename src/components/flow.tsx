const steps = [
  {
    id: "01",
    title: "Discovery",
    description: "Aligning on goals, mapping the architecture, and defining the strategic foundation.",
  },
  {
    id: "02",
    title: "Design",
    description: "Crafting the visual identity, UI/UX, and motion guidelines for a distinctive presence.",
  },
  {
    id: "03",
    title: "Build",
    description: "Developing robust, scalable headless architecture with precise attention to performance.",
  },
  {
    id: "04",
    title: "Launch",
    description: "Rigorous quality assurance, deployment, and ongoing optimization to ensure sustained growth.",
  },
];

export default function FlowSection() {
  return (
    <section className="w-full px-[20px] py-20 lg:px-[32px] lg:py-24">
      
      {/* =====================================================
          HEADER (Matches Projects & Services)
      ===================================================== */}
      <div className="flex flex-col lg:flex-row justify-between items-start mb-16 lg:mb-24">
        
        <div className="flex items-start">
          <h2 className="text-[36px] sm:text-[52px] md:text-[76px] lg:text-[100px] font-bold leading-[0.85] tracking-[-0.04em] uppercase">
            FLOW
          </h2>
          <sup className="ml-2 mt-1 md:mt-2 text-[12px] md:text-[14px] font-medium">
            (04)
          </sup>
        </div>

        <p className="max-w-[300px] text-[16px] md:text-[18px] font-medium leading-[1.3] mt-6 lg:mt-3 tracking-[-0.02em]">
          A streamlined, four-phase process designed to move from concept to a highly engineered reality.
        </p>

      </div>

      {/* =====================================================
          PROCESS GRID (Connected Timeline)
      ===================================================== */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-10">
        {steps.map((step) => (
          <div 
            key={step.id} 
            className="relative pt-6 border-t border-[var(--theme-card-border)]"
          >
            {/* Timeline Dot (Adds a subtle anchor point to the line) */}
            <div className="absolute top-[-3px] left-0 w-[5px] h-[5px] bg-[var(--theme-text)] rounded-full opacity-30" />
            
            {/* Number */}
            <span className="text-[12px] md:text-[13px] font-medium opacity-50 mb-4 block">
              {step.id}
            </span>
            
            {/* Title */}
            <h3 className="text-[15px] md:text-[16px] lg:text-[18px] font-semibold tracking-[-0.01em] uppercase text-[var(--theme-text)] mb-3">
              {step.title}
            </h3>
            
            {/* Description */}
            <p className="text-[13px] md:text-[14px] font-medium leading-[1.4] opacity-70">
              {step.description}
            </p>
            
          </div>
        ))}
      </div>

    </section>
  );
}