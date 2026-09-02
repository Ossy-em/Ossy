"use client";

import { useState, useEffect } from "react";
import LetterswapNav from "../components/letterswap-nav";

const projects = [
  {
    title: "Project One",
    category: "Brand / Web",
    image:
      "https://i.pinimg.com/736x/43/5c/5c/435c5c284c032c751d7f2d1fccfee50d.jpg",
  },
  {
    title: "Project Two",
    category: "Digital",
    image:
      "https://i.pinimg.com/1200x/13/3e/e0/133ee0989413a2d939d1dde6fc130193.jpg",
  },
  {
    title: "Project Three",
    category: "Interactive",
    image:
      "https://i.pinimg.com/originals/3c/91/51/3c9151ce683c97122545177d9106f251.gif",
  },
  {
    title: "Project Four",
    category: "Creative",
    image:
      "https://i.pinimg.com/1200x/14/09/b7/1409b72b594d4f61a40e2ba5a62cdb7d.jpg",
  },
  {
    title: "Project Five",
    category: "Brand / Web",
    image:
      "https://i.pinimg.com/736x/43/5c/5c/435c5c284c032c751d7f2d1fccfee50d.jpg",
  },
  {
    title: "Project Six",
    category: "Digital",
    image:
      "https://i.pinimg.com/1200x/13/3e/e0/133ee0989413a2d939d1dde6fc130193.jpg",
  },
];

export default function HeroSection() {
  return (
    <div className="hero-wrapper">
      <LetterswapNav />

      <main className="hero-layout">
        <section className="image-column">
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