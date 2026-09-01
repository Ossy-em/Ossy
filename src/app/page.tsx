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
      

      <div className="top-scroll-blur"></div>

      <nav className="global-nav">
        <div className="brand-logo">OSSY</div>

        <div className="nav-links">
          <a href="/projects">Projects</a>
          <a href="/services">Services</a>
          <a href="/solutions">Solutions</a>
          <a href="/blog">Blog</a>
          <a href="/contact">Contact</a>
        </div>

        <a href="/contact" className="mobile-contact">
          Contact
        </a>
      </nav>

      <main className="hero-layout">
        <section className="image-column">
          {projects.map((project, index) => (
            <article className="project-card" key={`${project.title}-${index}`}>
              <div className="project-image">
                <img src={project.image} alt={project.title} />
              </div>

              <div className="project-meta">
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
                A senior B2B brand and web studio. We design brands and the
                websites that carry them.
              </h1>
              <p>
                Built to the standard of the best work on the web, then help
                both grow.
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