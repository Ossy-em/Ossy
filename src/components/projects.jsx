const projects = [
  {
    image: "https://i.pinimg.com/736x/43/5c/5c/435c5c284c032c751d7f2d1fccfee50d.jpg",
    title: "Finite",
    category: "Bitcoin / Talent Intelligence",
  },
  {
    image: "https://i.pinimg.com/1200x/13/3e/e0/133ee0989413a2d939d1dde6fc130193.jpg",
    title: "Kyzenn",
    category: "Amazon Growth / eCommerce",
  },
  {
    image: "https://i.pinimg.com/originals/3c/91/51/3c9151ce683c97122545177d9106f251.gif",
    title: "Cardo Holdings",
    category: "Finance, Private Markets Advisory",
  },
  {
    image: "https://i.pinimg.com/1200x/14/09/b7/1409b72b594d4f61a40e2ba5a62cdb7d.jpg",
    title: "Baladi",
    category: "Food & Agriculture / Public Company",
  },
  {
    image: "https://i.pinimg.com/736x/43/5c/5c/435c5c284c032c751d7f2d1fccfee50d.jpg",
    title: "Orionix",
    category: "Digital Product",
  },
  {
    image: "https://i.pinimg.com/1200x/13/3e/e0/133ee0989413a2d939d1dde6fc130193.jpg",
    title: "Selected Work",
    category: "Identity / Web",
  },
];

export default function Projects() {
  return (
    <section className="w-full px-[20px] py-20 lg:px-[32px] lg:py-24">
      
      {/* =====================================================
          HEADER
      ===================================================== */}
      <div className="flex flex-col lg:flex-row justify-between items-start mb-12 lg:mb-16">
        
        <div className="flex items-start">
          <h2 className="text-[36px] sm:text-[52px] md:text-[76px] lg:text-[100px] font-bold leading-[0.85] tracking-[-0.04em]">
            PROJECTS
          </h2>
          <sup className="ml-2 mt-1 md:mt-2 text-[12px] md:text-[14px] font-medium">
            (8)
          </sup>
        </div>

        <p className="max-w-[300px] text-[16px] md:text-[18px] font-medium leading-[1.3] mt-6 lg:mt-3 tracking-[-0.02em]">
          Case studies that show how brand, web, and growth come together for B2B teams.
        </p>

      </div>

      {/* =====================================================
          PROJECT GRID (2-Column Symmetrical)
      ===================================================== */}
      {/* Reduced gap-x to 4 (16px) and tightened gap-y slightly */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-5 gap-y-6 lg:gap-y-7">
        {projects.map((project, index) => (
          <article key={index} className="group cursor-pointer">
            
            {/* Image Wrapper */}
            <div className="aspect-[4/3.2] w-full overflow-hidden rounded-[14px] bg-[var(--theme-image-bg)]">
              <img
                src={project.image}
                alt={project.title}
                className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
              />
            </div>

            {/* Metadata */}
            <div className="mt-4 flex items-start justify-between text-[15px] md:text-[16px] font-semibold tracking-[-0.02em]">
              <h3 className="text-[var(--theme-text)]">
                {project.title}
              </h3>
              <p className="text-[var(--theme-text)] text-right pl-4">
                {project.category}
              </p>
            </div>

          </article>
        ))}
      </div>

    </section>
  );
}