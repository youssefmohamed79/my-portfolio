"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import "./skill-orbit.css";

/* Simple original icons, drawn in the rust accent color */
const icons = {
  java: (
    <path d="M5 9h11v5a4 4 0 0 1-4 4H9a4 4 0 0 1-4-4V9Zm11 1h2a2 2 0 0 1 0 4h-2M8 3c0 1.5 1 1.5 1 3M12 3c0 1.5 1 1.5 1 3" />
  ),
  android: (
    <>
      <rect x="7" y="3" width="10" height="18" rx="2.5" />
      <path d="M10.5 18h3" />
    </>
  ),
  oop: (
    <>
      <path d="M12 3l8 4.5v9L12 21l-8-4.5v-9L12 3Z" />
      <path d="M4 7.5l8 4.5 8-4.5M12 12v9" />
    </>
  ),
  cpp: <path d="M9 8l-4 4 4 4M15 8l4 4-4 4" />,
  python: <path d="M5 7l5 5-5 5M12 18h7" />,
  react: (
    <>
      <circle cx="12" cy="12" r="1.8" fill="currentColor" />
      <ellipse cx="12" cy="12" rx="9" ry="3.6" />
      <ellipse cx="12" cy="12" rx="9" ry="3.6" transform="rotate(60 12 12)" />
      <ellipse cx="12" cy="12" rx="9" ry="3.6" transform="rotate(120 12 12)" />
    </>
  ),
};

type Skill = { id: keyof typeof icons; label: string; desc: string };

/* Every description must match the CV or the project code */
const skills: Skill[] = [
  { id: "java", label: "Java", desc: "The language of my Gym Tracker and Emergency Assistance apps." },
  { id: "android", label: "Android Studio", desc: "Where I build the Emergency Assistance app." },
  { id: "oop", label: "OOP", desc: "Classes and inheritance in my Java projects." },
  { id: "cpp", label: "C++", desc: "Intermediate (self-assessed), from my studies." },
  { id: "python", label: "Python", desc: "Beginner level, from my studies." },
  { id: "react", label: "React", desc: "This portfolio is built with React and Next.js." },
];

const SPEED = 5; // degrees per second

export default function SkillOrbit() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const slotRefs = useRef<(HTMLDivElement | null)[]>([]);
  const pausedRef = useRef(false);
  const leaveTimer = useRef(0);
  const [hoverId, setHoverId] = useState<string | null>(null);
  const [pinId, setPinId] = useState<string | null>(null);
  const [paused, setPaused] = useState(false);
  const activeId = hoverId ?? pinId;

  // Bubbles hold still while paused or while one is being read
  useEffect(() => {
    pausedRef.current = paused || activeId !== null;
  }, [paused, activeId]);

  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 70, damping: 18 });
  const sy = useSpring(my, { stiffness: 70, damping: 18 });
  const rotateY = useTransform(sx, [-0.5, 0.5], [-5, 5]);
  const rotateX = useTransform(sy, [-0.5, 0.5], [4, -4]);

  useEffect(() => {
    const wrap = wrapRef.current;
    if (!wrap) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let angle = 0;
    let last = 0;
    let raf = 0;
    let running = false;
    let visible = true;

    let rx = 0;
    let ry = 0;

    // Read layout only when the size changes, not on every frame
    const measure = () => {
      const bubble = slotRefs.current[0]?.firstElementChild as HTMLElement | null;
      const half = (bubble?.offsetWidth ?? 0) / 2 + 4;
      rx = wrap.clientWidth / 2 - half;
      ry = wrap.clientHeight / 2 - half;
      wrap.style.setProperty("--rx", `${rx}px`);
      wrap.style.setProperty("--ry", `${ry}px`);
      place();
    };

    // All bubbles share one ellipse and one speed, so they can never collide
    const place = () => {
      skills.forEach((_, i) => {
        const el = slotRefs.current[i];
        if (!el) return;
        const a = ((i * (360 / skills.length) + angle) * Math.PI) / 180;
        const x = Math.cos(a) * rx;
        const y = Math.sin(a) * ry;
        el.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0)`;
        const flip = y > 0 ? "up" : "down";
        const h = x > rx * 0.4 ? "r" : x < -rx * 0.4 ? "l" : "c";
        if (el.dataset.flip !== flip) el.dataset.flip = flip;
        if (el.dataset.h !== h) el.dataset.h = h;
      });
    };

    const tick = (now: number) => {
      const step = pausedRef.current ? 0 : (SPEED * Math.min(now - last, 100)) / 1000;
      last = now;
      if (step) {
        angle += step;
        place();
      }
      raf = requestAnimationFrame(tick);
    };

    const run = () => {
      if (reduce || running || !visible || document.hidden) return;
      running = true;
      last = performance.now();
      raf = requestAnimationFrame(tick);
    };

    const stop = () => {
      running = false;
      cancelAnimationFrame(raf);
    };

    measure();
    wrap.dataset.ready = "true";
    run();

    const resize = new ResizeObserver(measure);
    resize.observe(wrap);
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) run();
      else stop();
    });
    io.observe(wrap);

    const onVisibility = () => (document.hidden ? stop() : run());
    const onMove = (e: PointerEvent) => {
      if (reduce) return;
      mx.set(e.clientX / window.innerWidth - 0.5);
      my.set(e.clientY / window.innerHeight - 0.5);
    };
    const onDown = (e: PointerEvent) => {
      if (!(e.target as HTMLElement).closest(".orb-bubble")) setPinId(null);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setPinId(null);
      setHoverId(null);
    };
    document.addEventListener("visibilitychange", onVisibility);
    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerdown", onDown);
    window.addEventListener("keydown", onKey);

    return () => {
      stop();
      resize.disconnect();
      io.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("keydown", onKey);
    };
  }, [mx, my]);

  useEffect(() => () => window.clearTimeout(leaveTimer.current), []);

  const enter = (id: string) => {
    window.clearTimeout(leaveTimer.current);
    setHoverId(id);
  };

  const leave = () => {
    window.clearTimeout(leaveTimer.current);
    leaveTimer.current = window.setTimeout(() => setHoverId(null), 200);
  };

  return (
    <div ref={wrapRef} className="orbit-wrap">
      <motion.div className="orbit-tilt" style={{ rotateX, rotateY, transformPerspective: 1100 }}>
        <div className="orbit-track" aria-hidden="true" />

        <h1 className="orbit-name">
          <span>Youssef</span> <span>Mohamed</span>
        </h1>

        <ul className="orbit-list" aria-label="Skills">
          {skills.map((s, i) => {
            const active = activeId === s.id;
            return (
              <li key={s.id}>
                <div
                  ref={(el) => {
                    slotRefs.current[i] = el;
                  }}
                  className="orb-slot"
                  data-active={active}
                >
                  <button
                    type="button"
                    className="orb-bubble"
                    aria-describedby={`skill-${s.id}`}
                    onPointerEnter={(e) => e.pointerType === "mouse" && enter(s.id)}
                    onPointerLeave={leave}
                    onFocus={() => enter(s.id)}
                    onBlur={leave}
                    onClick={() => setPinId((p) => (p === s.id ? null : s.id))}
                  >
                    <svg className="orb-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      {icons[s.id]}
                    </svg>
                    <span className="orb-label">{s.label}</span>
                  </button>
                  <p className="orb-tip" id={`skill-${s.id}`} role="tooltip">
                    {s.desc}
                  </p>
                </div>
              </li>
            );
          })}
        </ul>
      </motion.div>

      <button type="button" className="orbit-pause" aria-pressed={paused} onClick={() => setPaused((p) => !p)}>
        <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          {paused ? <path d="M7 4l13 8-13 8z" /> : <path d="M6 4h4v16H6zM14 4h4v16h-4z" />}
        </svg>
        <span className="sr-only">Pause skill orbit</span>
      </button>
    </div>
  );
}
