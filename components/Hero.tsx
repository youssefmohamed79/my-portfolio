"use client";

import { useRef } from "react";
import type { ReactNode } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import SkillOrbit from "./SkillOrbit";
import "./hero.css";

function SocialLink({ href, name, children }: { href: string; name: string; children: ReactNode }) {
  return (
    <a className="hero-social" href={href} target="_blank" rel="noopener noreferrer" aria-label={name}>
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        {children}
      </svg>
    </a>
  );
}

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();

  // 0 at the top of the page, 1 when the hero has scrolled out of view
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const range = (to: number): [number, number] => (reduce ? [0, 0] : [0, to]);
  const glowY = useTransform(scrollYProgress, [0, 1], range(260));
  const orbitY = useTransform(scrollYProgress, [0, 1], range(90));
  const copyY = useTransform(scrollYProgress, [0, 1], range(40));

  return (
    <section id="home" ref={ref} className="hero">
      <motion.div className="hero-glow" style={{ x: "-50%", y: glowY }} />

      <motion.div className="hero-orbit" style={{ y: orbitY }}>
        <SkillOrbit />
      </motion.div>

      <motion.div className="hero-copy" style={{ y: copyY }}>
        <p className="hero-role">Computer Engineering student at AAST</p>
        <p className="hero-lede">
          I build Android apps in Java, and I&rsquo;m looking for software, AI and computer
          engineering internships, including international ones.
        </p>

        <div className="hero-actions">
          <a className="hero-btn hero-btn--main" href="#projects">View projects</a>
          <a className="hero-btn" href="/cv.pdf" download>Download CV</a>
          <span className="hero-socials">
            <SocialLink href="https://github.com/youssefmohamed79" name="GitHub">
              <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
            </SocialLink>
            <SocialLink href="https://www.linkedin.com/in/youssef-m-aly/" name="LinkedIn">
              <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z" />
              <rect x="2" y="9" width="4" height="12" />
              <circle cx="4" cy="4" r="2" />
            </SocialLink>
            <SocialLink href="mailto:Youssefm.aly5@gmail.com" name="Email">
              <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
              <polyline points="22,6 12,13 2,6" />
            </SocialLink>
          </span>
        </div>
      </motion.div>
    </section>
  );
}
