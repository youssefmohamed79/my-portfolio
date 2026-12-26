"use client";

import { useRef } from "react";
import type { CSSProperties, ReactNode } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import SkillOrbit from "./SkillOrbit";

function SocialLink({ href, name, children }: { href: string; name: string; children: ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" aria-label={name} style={{ display: "flex", color: "rgba(237,227,207,0.75)" }}>
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        {children}
      </svg>
    </a>
  );
}

const label: CSSProperties = {
  fontSize: "11.5px",
  fontWeight: 500,
  letterSpacing: "0.18em",
  textTransform: "uppercase",
  color: "rgba(237,227,207,0.65)",
  fontFamily: "var(--font-label), Georgia, serif",
  textDecoration: "none",
};

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();

  // 0 at the top of the page, 1 when the hero has scrolled out of view
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const range = (to: number): [number, number] => (reduce ? [0, 0] : [0, to]);
  const glowY = useTransform(scrollYProgress, [0, 1], range(260)); // slowest layer
  const labelY = useTransform(scrollYProgress, [0, 1], range(60));
  const orbitY = useTransform(scrollYProgress, [0, 1], range(140));
  const copyY = useTransform(scrollYProgress, [0, 1], range(90));
  const fade = useTransform(scrollYProgress, [0, 0.75], [1, 0]);

  return (
    <section
      id="home"
      ref={ref}
      style={{
        position: "relative",
        width: "100%",
        minHeight: "100svh",
        overflow: "hidden",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        padding: "110px 24px 120px",
        background:
          "radial-gradient(ellipse at 50% 35%, #3b382d 0%, #2e2c24 55%, #24221b 100%)",
      }}
    >
      {/* Layer 1: warm glow, moves slowest */}
      <motion.div
        style={{
          x: "-50%",
          y: glowY,
          position: "absolute",
          top: "-10%",
          left: "50%",
          width: "1000px",
          height: "720px",
          background:
            "radial-gradient(ellipse at 50% 30%, rgba(201,168,124,0.12) 0%, transparent 68%)",
          pointerEvents: "none",
        }}
      />

      {/* Layers 2 to 4: label, orbit, and text move at different speeds */}
      <motion.div
        style={{
          opacity: fade,
          position: "relative",
          zIndex: 10,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
        }}
      >
        <motion.div style={{ y: labelY }}>
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1, ease: "easeOut" }}
            style={{
              margin: 0,
              fontFamily: "var(--font-label), Georgia, serif",
              fontSize: "12px",
              fontWeight: 600,
              letterSpacing: "0.34em",
              textTransform: "uppercase",
              color: "#b5562e",
              paddingLeft: "0.34em",
            }}
          >
            Software Engineer
          </motion.p>
        </motion.div>

        <motion.div style={{ y: orbitY, position: "relative", zIndex: 20 }}>
          <SkillOrbit />
        </motion.div>

        <motion.div
          style={{
            y: copyY,
            position: "relative",
            zIndex: 1,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
          }}
        >
          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.42, ease: "easeOut" }}
            style={{
              margin: 0,
              maxWidth: "540px",
              textAlign: "center",
              fontFamily: "var(--font-display), Georgia, serif",
              fontStyle: "italic",
              fontWeight: 400,
              fontSize: "20px",
              lineHeight: 1.45,
              color: "rgba(237,227,207,0.85)",
            }}
          >
            Computer Engineering student at AAST, building practical applications from Android apps to AI-powered web products.
          </motion.p>

          <motion.a
            href="#projects"
            initial={{ opacity: 0, y: 18, backgroundColor: "rgba(237,227,207,0)", color: "#ede3cf" }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.58, ease: "easeOut" }}
            whileHover={{ backgroundColor: "rgba(237,227,207,1)", color: "#2b2118" }}
            whileTap={{ scale: 0.97 }}
            style={{
              marginTop: "30px",
              padding: "20px 58px",
              borderRadius: "50%",
              border: "1px solid rgba(201,168,124,0.8)",
              textDecoration: "none",
              fontSize: "12px",
              fontWeight: 600,
              letterSpacing: "0.22em",
              textTransform: "uppercase",
              fontFamily: "var(--font-label), Georgia, serif",
            }}
          >
            View Projects
          </motion.a>
        </motion.div>
      </motion.div>

      {/* Footer bar */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.8, ease: "easeOut" }}
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          right: 0,
          zIndex: 10,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "0 32px 26px",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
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
        </div>

        <a href="/cv.pdf" download style={label}>
          Download CV
        </a>
      </motion.div>
    </section>
  );
}