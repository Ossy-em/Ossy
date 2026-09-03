"use client";

import { useState, useEffect, useRef } from "react";
// 1. Swap the import to your new Shadcn UI component path
import { AnimatedNavFramer } from "../components/letterswap-nav";

const projects = [
  {
    title: "Project One",
    category: "Brand / Web",
    image: "https://i.pinimg.com/736x/43/5c/5c/435c5c284c032c751d7f2d1fccfee50d.jpg",
  },
  {
    title: "Project Two",
    category: "Digital",
    image: "https://i.pinimg.com/1200x/13/3e/e0/133ee0989413a2d939d1dde6fc130193.jpg",
  },
  {
    title: "Project Three",
    category: "Interactive",
    image: "https://i.pinimg.com/originals/3c/91/51/3c9151ce683c97122545177d9106f251.gif",
  },
  {
    title: "Project Four",
    category: "Creative",
    image: "https://i.pinimg.com/1200x/14/09/b7/1409b72b594d4f61a40e2ba5a62cdb7d.jpg",
  },
  {
    title: "Project Five",
    category: "Brand / Web",
    image: "https://i.pinimg.com/736x/43/5c/5c/435c5c284c032c751d7f2d1fccfee50d.jpg",
  },
  {
    title: "Project Six",
    category: "Digital",
    image: "https://i.pinimg.com/1200x/13/3e/e0/133ee0989413a2d939d1dde6fc130193.jpg",
  },
];

export default function HeroSection() {
const scrollRef = useRef<HTMLElement | null>(null);

  const scroll = (direction: "left" | "right") => {
    if (scrollRef.current) {
      // 1. Target the first card inside the reference container
      const card = scrollRef.current.querySelector('.project-card');
      
      if (card) {
        // 2. Calculate exact width + gap (12px on small screens, 16px on tablet)
        const gap = window.innerWidth <= 640 ? 12 : 16;
        const scrollAmount = card.clientWidth + gap;
        
        // 3. Slide perfectly by one complete image
        scrollRef.current.scrollBy({
          left: direction === "left" ? -scrollAmount : scrollAmount,
          behavior: "smooth",
        });
      }
    }
  };

  return (
    <div className="hero-wrapper">
      <AnimatedNavFramer />

      <main className="hero-layout">
        
        <div className="image-column-container">
          
          <button 
            className="mobile-nav-btn left-btn" 
            onClick={() => scroll("left")}
            aria-label="Scroll left"
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="m15 18-6-6 6-6"/></svg>
          </button>

          <section className="image-column" ref={scrollRef}>
            {projects.map((project, index) => (
              <article className="project-card" key={`${project.title}-${index}`}>
                <div className="project-image">
                  <img src={project.image} alt={project.title} />
                </div>

                <div className="project-meta text-[var(--theme-text)]">
                  <span>{project.title}</span>
                  <span className="project-category">{project.category}</span>
                </div>
              </article>
            ))}
          </section>

          <button 
            className="mobile-nav-btn right-btn" 
            onClick={() => scroll("right")}
            aria-label="Scroll right"
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="m9 18 6-6-6-6"/></svg>
          </button>

        </div>

        <aside className="text-column">
          <div className="sticky-content">
            <div className="hero-copy">
              <h1>
                I design and build digital products, brands, and experiences from
                idea to launch.
              </h1>

              <p>
                I bring strategy, design, and engineering together to create work
                that looks good, works well, and is built to grow.
              </p>
            </div>

            <a href="/contact" className="hero-cta">
              Start a project
            </a>
          </div>
        </aside>
      </main>
    </div>
  );
}