"use client";

import { motion } from "framer-motion";
import { useState, useEffect } from "react";
import Link from "next/link";

const links = [
  { name: "Projects", href: "/projects" },
  { name: "Services", href: "/services" },
  { name: "Solutions", href: "/solutions" },
  { name: "Blog", href: "/blog" },
  { name: "Contact", href: "/contact" },
];

export default function GlobalNav() {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    let lastScrollY = window.scrollY;

    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      if (currentScrollY < 50) {
        // Absolute top of page -> Show navbar
        setIsVisible(true);
      } else if (currentScrollY > lastScrollY) {
        // Scrolling DOWN -> Hide navbar
        setIsVisible(false);
      } else {
        // Scrolling UP -> Show navbar
        setIsVisible(true);
      }

      lastScrollY = currentScrollY;
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`global-nav transition-transform duration-300 ease-in-out ${
        isVisible ? "translate-y-0" : "-translate-y-full"
      }`}
    >
      <div className="brand-logo">OSSY</div>
      
      <div className="nav-links hidden md:flex gap-8 text-sm font-medium">
        {links.map((link) => (
          <LetterSwapLink key={link.name} label={link.name} href={link.href} />
        ))}
      </div>

      <Link href="/contact" className="mobile-contact">
        Contact
      </Link>
    </nav>
  );
}

function LetterSwapLink({ label, href }: { label: string; href: string }) {
  return (
    <Link href={href} className="relative overflow-hidden cursor-pointer flex">
      <span className="sr-only">{label}</span>
      
      <motion.div
        className="relative flex whitespace-nowrap"
        initial="initial"
        whileHover="hovered"
      >
        {/* Top Text */}
        <div className="flex">
          {label.split("").map((letter, i) => (
            <motion.span
              key={i}
              variants={{
                initial: { y: "0%" },
                hovered: { y: ["0%", "-100%", "0%"] }
              }}
              transition={{
                duration: 0.6,
                ease: "easeInOut",
                delay: i * 0.03,
              }}
              className="inline-block transition-colors hover:text-[var(--theme-text)] opacity-70 hover:opacity-100"
            >
              {letter === " " ? "\u00A0" : letter}
            </motion.span>
          ))}
        </div>

        {/* Bottom Text */}
        <div className="absolute flex top-full left-0">
          {label.split("").map((letter, i) => (
            <motion.span
              key={i}
              variants={{
                initial: { y: "0%" },
                hovered: { y: ["0%", "-100%", "0%"] }
              }}
              transition={{
                duration: 0.6,
                ease: "easeInOut",
                delay: i * 0.03,
              }}
              className="inline-block text-[var(--theme-text)]"
            >
              {letter === " " ? "\u00A0" : letter}
            </motion.span>
          ))}
        </div>
      </motion.div>
    </Link>
  );
}