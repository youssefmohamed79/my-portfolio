"use client";

import { useEffect, useRef, useState } from "react";
import type { CSSProperties } from "react";
import "./project-cards.css";
import Parallax from "./Parallax";
import BookSpread from "./BookSpread";
import { projects } from "./projects";

const ACCENT = "#b5562e";

export default function ProjectCards() {
  const stageRef = useRef<HTMLElement>(null);
  const [activeId, setActiveId] = useState<string | null>(null);
  const active = projects.find((p) => p.id === activeId) ?? null;

  // Entrance animation and mouse parallax
  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          stage.dataset.in = "true";
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );
    observer.observe(stage);

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    let px = 0;
    let py = 0;

    const apply = () => {
      frame = 0;
      stage.style.setProperty("--px", String(px));
      stage.style.setProperty("--py", String(py));
    };

    const onMove = (e: PointerEvent) => {
      if (reduce.matches) return;
      px = e.clientX / window.innerWidth - 0.5;
      py = e.clientY / window.innerHeight - 0.5;
      if (!frame) frame = requestAnimationFrame(apply);
    };

    window.addEventListener("pointermove", onMove, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener("pointermove", onMove);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <section id="projects" ref={stageRef} className="pc-stage" aria-labelledby="projects-title">
      <Parallax className="pc-layer pc-layer--glow" from={-200} to={200}>
        <div className="pc-glow" />
      </Parallax>
      <Parallax className="pc-layer pc-layer--word" from={-70} to={70}>
        <h2 id="projects-title" className="pc-word">Projects</h2>
      </Parallax>

      <Parallax className="pc-layer pc-layer--gallery" from={40} to={-40}>
        <div className="pc-gallery">
          {projects.map((project) => {
            const { Motif } = project;

            return (
              <button
                key={project.id}
                type="button"
                className="pc-card"
                data-slot={project.slot}
                aria-haspopup="dialog"
                data-project={project.id}
                onClick={(e) => {
                  e.currentTarget.focus(); // so closing the book returns here in every browser
                  setActiveId(project.id);
                }}
                style={
                  {
                    "--cover-color": project.frame,
                    "--cover-ink": project.textInk,
                    "--d": project.delay,
                  } as CSSProperties
                }
              >
              <span className="pc-book">
                <span className="pc-shadow" />
                <span className="pc-back" />
                <span className="pc-pages" />
                <span className="pc-front">
                  <svg aria-hidden="true" className="pc-art" viewBox="0 0 672 1000" preserveAspectRatio="none">
                    <rect x="34" y="34" width="604" height="932" rx="10" fill="none" stroke={project.frame} strokeWidth="6" />
                    <rect x="54" y="54" width="564" height="892" rx="4" fill="none" stroke={ACCENT} strokeWidth="2" opacity="0.7" />
                    {[
                      [74, 74],
                      [598, 74],
                      [74, 926],
                      [598, 926],
                    ].map(([cx, cy]) => (
                      <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r="11" fill={ACCENT} />
                    ))}
                    <Motif />
                  </svg>

                  <span className="pc-copy">
                    <span className="pc-kicker">{project.status} · {project.numeral}</span>
                    <span className="pc-title">{project.coverTitle}</span>
                    <span className="pc-subtitle">{project.subtitle}</span>
                    <span />
                    <span className="pc-footer">{project.footer}</span>
                  </span>
                </span>
                <span className="pc-badge">Open</span>
              </span>
            </button>
            );
          })}
        </div>
      </Parallax>

      {active && <BookSpread key={active.id} project={active} onClose={() => setActiveId(null)} />}
    </section>
  );
}
