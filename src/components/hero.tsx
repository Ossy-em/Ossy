"use client";

import { useEffect, useRef } from "react";
import { AnimatedNavFramer } from "../components/letterswap-nav";

const projects = [
  {
    title: "Project One",
    category: "Brand / Web",
    image: "https://i.pinimg.com/736x/43/5c/5c/435c5c284c032c751d7f2d1fccfee50d.jpg",
    mobileWidth: "w-[75vw] sm:w-[65vw]", 
    mobileHeight: "h-[30vh] min-h-[235px]",
  },
  {
    title: "Project Two",
    category: "Digital",
    image: "https://i.pinimg.com/1200x/13/3e/e0/133ee0989413a2d939d1dde6fc130193.jpg",
    mobileWidth: "w-[60vw] sm:w-[50vw]", 
    mobileHeight: "h-[22vh] min-h-[180px]",
  },
  {
    title: "Project Three",
    category: "Interactive",
    image: "https://i.pinimg.com/originals/3c/91/51/3c9151ce683c97122545177d9106f251.gif",
    mobileWidth: "w-[85vw] sm:w-[75vw]", 
    mobileHeight: "h-[35vh] min-h-[270px]",
  },
  {
    title: "Project Four",
    category: "Creative",
    image: "https://i.pinimg.com/1200x/14/09/b7/1409b72b594d4f61a40e2ba5a62cdb7d.jpg",
    mobileWidth: "w-[68vw] sm:w-[58vw]", 
    mobileHeight: "h-[26vh] min-h-[200px]",
  },
  {
    title: "Project Five",
    category: "Brand / Web",
    image: "https://i.pinimg.com/736x/43/5c/5c/435c5c284c032c751d7f2d1fccfee50d.jpg",
    mobileWidth: "w-[72vw] sm:w-[62vw]", 
    mobileHeight: "h-[28vh] min-h-[220px]",
  },
  {
    title: "Project Six",
    category: "Digital",
    image: "https://i.pinimg.com/1200x/13/3e/e0/133ee0989413a2d939d1dde6fc130193.jpg",
    mobileWidth: "w-[88vw] sm:w-[78vw]", 
    mobileHeight: "h-[33vh] min-h-[250px]",
  },
];

const infiniteProjects = [...projects, ...projects];

export default function HeroSection() {
  const scrollRef = useRef<HTMLElement | null>(null);
  const isInteracting = useRef(false);
  const scrollPos = useRef(0);

  useEffect(() => {
    const container = scrollRef.current;
    if (!container) return;

    let animationId: number;

    const continuousScroll = () => {
      if (window.innerWidth < 1024) {
        if (!isInteracting.current) {
          scrollPos.current += 0.7;

          if (scrollPos.current >= container.scrollWidth / 2) {
            scrollPos.current = 0;
          }

          container.scrollLeft = scrollPos.current;
        } else {
          scrollPos.current = container.scrollLeft;
        }
      }
      animationId = requestAnimationFrame(continuousScroll);
    };

    animationId = requestAnimationFrame(continuousScroll);

    return () => cancelAnimationFrame(animationId);
  }, []);

  return (
    <div className="w-full bg-[var(--theme-bg)] text-[var(--theme-text)] relative">
      <AnimatedNavFramer />

      <main className="flex flex-col lg:grid lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-[56px] pt-[60px] lg:pt-[140px] items-start pl-[20px] sm:pl-[32px] pr-0 lg:px-[32px]">
        
        <div className="order-2 lg:order-none w-full lg:w-[70%] relative">
          
          <section 
            className="w-full flex flex-row lg:flex-col items-end lg:items-start overflow-x-auto lg:overflow-visible gap-[16px] sm:gap-[20px] lg:gap-[32px] -mx-[20px] sm:-mx-[32px] lg:mx-0 pt-[20px] lg:pt-[32px] pb-[40px] lg:pb-[32px] [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]" 
            ref={scrollRef}
            onTouchStart={() => (isInteracting.current = true)}
            onTouchEnd={() => (isInteracting.current = false)}
            onMouseEnter={() => (isInteracting.current = true)}
            onMouseLeave={() => (isInteracting.current = false)}
          >
            {infiniteProjects.map((project, index) => (
              <article 
                className={`group shrink-0 relative lg:w-full ${project.mobileWidth} ${index >= 6 ? "lg:hidden" : ""}`} 
                key={`${project.title}-${index}`}
              >
                <div className={`w-full ${project.mobileHeight} lg:h-[41vh] lg:min-h-[260px] overflow-hidden bg-[var(--theme-image-bg)]`}>
                  <img 
                    src={project.image} 
                    alt={project.title} 
                    className="w-full h-full block object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.02]"
                  />
                </div>

                <div className="hidden lg:flex items-center justify-between mt-[9px] text-[13px] font-bold leading-[1.2] text-[var(--theme-text)]">
                  <span>{project.title}</span>
                  <span>{project.category}</span>
                </div>
              </article>
            ))}
          </section>

        </div>

        <aside className="order-1 lg:order-none w-full lg:w-auto lg:min-w-0 self-stretch px-[20px] sm:px-[32px] lg:px-0">
          <div className="relative lg:sticky top-auto lg:top-0 h-auto lg:h-screen min-h-[55vh] lg:min-h-0 pt-[50px] lg:pt-[10vh] pb-[40px] lg:pb-[6vh] flex flex-col justify-between">
            <div className="max-w-[590px]">
              <h1 className="m-0 text-[44px] sm:text-[clamp(44px,9vw,64px)] lg:text-[clamp(48px,4.6vw,72px)] leading-[0.95] font-bold tracking-[-0.045em]">
                I design and build digital products, brands, and experiences from
                idea to launch.
              </h1>

              <p className="max-w-[500px] mt-[24px] lg:mt-[30px] text-[17px] sm:text-[18px] lg:text-[clamp(18px,1.5vw,23px)] leading-[1.3] font-bold">
                I bring strategy, design, and engineering together to create work
                that looks good, works well, and is built to grow.
              </p>
            </div>

            <a 
              href="/contact" 
              className="inline-block self-start pb-[7px] border-b-[2px] border-current text-[18px] font-bold text-[var(--theme-text)]"
            >
              Start a project
            </a>
          </div>
        </aside>
      </main>
    </div>
  );
}