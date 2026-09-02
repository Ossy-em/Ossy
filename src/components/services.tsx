const services = [
  {
    id: "01",
    title: "Brand Architecture",
    description: "Positioning, messaging, and visual identity systems designed for scale and market longevity.",
  },
  {
    id: "02",
    title: "Digital Product",
    description: "Intuitive, user-centric interfaces and UX strategies crafted to convert and retain your core audience.",
  },
  {
    id: "03",
    title: "Web Development",
    description: "High-performance, scalable headless architecture and custom creative builds using modern frameworks.",
  },
  {
    id: "04",
    title: "Growth & SEO",
    description: "Ongoing technical optimization, conversion rate improvements, and technical support post-launch.",
  },
];

export default function ServicesSection() {
  return (
    <section className="w-full px-[20px] py-20 lg:px-[32px] lg:py-24">
      
      {/* =====================================================
          HEADER
      ===================================================== */}
      <div className="flex flex-col lg:flex-row justify-between items-start mb-16 lg:mb-24">
        
        <div className="flex items-start">
          <h2 className="text-[36px] sm:text-[52px] md:text-[76px] lg:text-[100px] font-bold leading-[0.85] tracking-[-0.04em] uppercase">
            SERVICES
          </h2>
          <sup className="ml-2 mt-1 md:mt-2 text-[12px] md:text-[14px] font-medium">
            (04)
          </sup>
        </div>

        <p className="max-w-[300px] text-[16px] md:text-[18px] font-medium leading-[1.3] mt-6 lg:mt-3 tracking-[-0.02em]">
          End-to-end digital capabilities, from initial brand strategy to high-performance engineering.
        </p>

      </div>

      {/* =====================================================
          SERVICES LIST 
      ===================================================== */}
      <div className="flex flex-col w-full">
        {services.map((service, index) => (
          <div 
            key={service.id} 
            className={`group flex flex-col md:flex-row justify-between items-start md:items-center py-5 md:py-6 border-t border-[var(--theme-card-border)] transition-colors duration-300 hover:bg-[var(--theme-card-bg)] px-4 -mx-4 rounded-[14px] ${
              index === services.length - 1 ? "border-b" : ""
            }`}
          >
            
            {/* Number and Title */}
            <div className="flex items-center gap-6 md:gap-8 w-full md:w-1/2">
              <span className="text-[12px] md:text-[13px] font-medium opacity-50">
                {service.id}
              </span>
              {/* Titles are now fully uppercase and fonts reduced further */}
              <h3 className="text-[15px] md:text-[16px] lg:text-[18px] font-semibold tracking-[-0.01em] uppercase text-[var(--theme-text)]">
                {service.title}
              </h3>
            </div>

            {/* Description */}
            <div className="mt-3 md:mt-0 w-full md:w-[45%] lg:w-[35%]">
              {/* Descriptions scaled down even further */}
              <p className="text-[13px] md:text-[14px] font-medium leading-[1.4] opacity-70">
                {service.description}
              </p>
            </div>

          </div>
        ))}
      </div>

    </section>
  );
}