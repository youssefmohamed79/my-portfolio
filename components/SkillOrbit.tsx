"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import "./skill-orbit.css";

/* Simple original icons, drawn in the rust accent color */
const icons = {
  java: () => (
    <path d="M5 9h11v5a4 4 0 0 1-4 4H9a4 4 0 0 1-4-4V9Zm11 1h2a2 2 0 0 1 0 4h-2M8 3c0 1.5 1 1.5 1 3M12 3c0 1.5 1 1.5 1 3" />
  ),
  android: () => (
    <>
      <rect x="7" y="3" width="10" height="18" rx="2.5" />
      <path d="M10.5 18h3" />
    </>
  ),
  oop: () => (
    <>
      <path d="M12 3l8 4.5v9L12 21l-8-4.5v-9L12 3Z" />
      <path d="M4 7.5l8 4.5 8-4.5M12 12v9" />
    </>
  ),
  react: () => (
    <>
      <circle cx="12" cy="12" r="1.8" fill="currentColor" />
      <ellipse cx="12" cy="12" rx="9" ry="3.6" />
      <ellipse cx="12" cy="12" rx="9" ry="3.6" transform="rotate(60 12 12)" />
      <ellipse cx="12" cy="12" rx="9" ry="3.6" transform="rotate(120 12 12)" />
    </>
  ),
  python: () => <path d="M9 8l-4 4 4 4M15 8l4 4-4 4" />,
  ai: () => (
    <path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5L18 18M6 18l2.5-2.5M15.5 8.5L18 6" />
  ),
};

type Skill = {
  id: string;
  label: string;
  desc: string;
  ring: "in" | "out";
  angle: number; // starting angle in degrees
  icon: keyof typeof icons;
};

/* Edit labels and descriptions here */
const skills: Skill[] = [
  { id: "java", label: "Java", desc: "The language behind my Android apps and OOP coursework.", ring: "in", angle: -90, icon: "java" },
  { id: "android", label: "Android Studio", desc: "The IDE where I build and test my mobile apps.", ring: "in", angle: 30, icon: "android" },
  { id: "oop", label: "OOP", desc: "Designing with classes and objects so code stays clean.", ring: "in", angle: 150, icon: "oop" },
  { id: "react", label: "React", desc: "Interactive web interfaces, like the FinSight dashboard.", ring: "out", angle: 0, icon: "react" },
  { id: "python", label: "Python", desc: "Backend and data work behind the AI features.", ring: "out", angle: 120, icon: "python" },
  { id: "ai", label: "AI API", desc: "Connects FinSight to AI models for personal insights.", ring: "out", angle: 240, icon: "ai" },
];

const SPEED = { in: 7.5, out: -6 }; // degrees per second (outer ring turns the other way)
const RADIUS = { in: 0.4, out: 0.5 }; // fraction of the orbit size, must match the CSS

export default function SkillOrbit() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const slotRefs = useRef<(HTMLDivElement | null)[]>([]);
  const leaveTimer = useRef(0);
  const [hoverId, setHoverId] = useState<string | null>(null);
  const [pinId, setPinId] = useState<string | null>(null);

  // Smooth mouse tilt, driven by motion values (no re-renders)
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 70, damping: 18 });
  const sy = useSpring(my, { stiffness: 70, damping: 18 });
  const rotateY = useTransform(sx, [-0.5, 0.5], [-9, 9]);
  const rotateX = useTransform(sy, [-0.5, 0.5], [7, -7]);

  // One animation loop moves every bubble. Hovering never pauses it.
  useEffect(() => {
    const wrap = wrapRef.current;
    if (!wrap) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const start = performance.now();
    let size = wrap.clientWidth;
    let raf = 0;
    let running = false;
    let visible = true;

    const place = (now: number) => {
      const t = (now - start) / 1000;
      skills.forEach((s, i) => {
        const el = slotRefs.current[i];
        if (!el) return;
        const r = size * RADIUS[s.ring];
        const a = ((s.angle + SPEED[s.ring] * t) * Math.PI) / 180;
        const x = Math.cos(a) * r;
        const y = Math.sin(a) * r;
        el.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0)`;

        // Tell the CSS which side the description card should open on
        const flip = y > 0 ? "up" : "down";
        if (el.dataset.flip !== flip) el.dataset.flip = flip;
        const h = x > size * 0.22 ? "r" : x < -size * 0.22 ? "l" : "c";
        if (el.dataset.h !== h) el.dataset.h = h;
      });
    };

    const tick = (now: number) => {
      place(now);
      raf = requestAnimationFrame(tick);
    };

    const run = () => {
      if (reduce || running || !visible || document.hidden) return;
      running = true;
      raf = requestAnimationFrame(tick);
    };

    const stop = () => {
      running = false;
      cancelAnimationFrame(raf);
    };

    place(start);
    wrap.dataset.ready = "true";
    run();

    const resize = new ResizeObserver(() => {
      size = wrap.clientWidth;
      if (!running) place(reduce ? start : performance.now());
    });
    resize.observe(wrap);

    // Stop the loop when the hero is off screen or the tab is hidden
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) run();
      else stop();
    });
    io.observe(wrap);

    const onVisibility = () => {
      if (document.hidden) stop();
      else run();
    };
    document.addEventListener("visibilitychange", onVisibility);

    const onMove = (e: PointerEvent) => {
      if (reduce) return;
      mx.set(e.clientX / window.innerWidth - 0.5);
      my.set(e.clientY / window.innerHeight - 0.5);
    };
    const onLeaveWindow = () => {
      mx.set(0);
      my.set(0);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("mouseleave", onLeaveWindow);

    return () => {
      stop();
      resize.disconnect();
      io.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
      window.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("mouseleave", onLeaveWindow);
    };
  }, [mx, my]);

  // Clicking anywhere else un-pins the open card
  useEffect(() => {
    const onDown = (e: PointerEvent) => {
      if (!(e.target as HTMLElement).closest(".orb-bubble")) setPinId(null);
    };
    window.addEventListener("pointerdown", onDown);
    return () => window.removeEventListener("pointerdown", onDown);
  }, []);

  useEffect(() => () => window.clearTimeout(leaveTimer.current), []);

  const enter = (id: string) => {
    window.clearTimeout(leaveTimer.current);
    setHoverId(id);
  };

  // A short delay keeps the card open while the bubble drifts under the cursor
  const leave = () => {
    window.clearTimeout(leaveTimer.current);
    leaveTimer.current = window.setTimeout(() => setHoverId(null), 280);
  };

  const activeId = hoverId ?? pinId;

  return (
    <div ref={wrapRef} className="orbit-wrap" role="group" aria-label="Skills">
      <motion.div
        className="orbit-tilt"
        style={{ rotateX, rotateY, transformPerspective: 1100 }}
      >
        <div className="orbit-track orbit-track--in" />
        <div className="orbit-track orbit-track--out" />

        <div className="orbit-name" aria-hidden="true">
          <span>Youssef</span>
          <span>Mohamed</span>
        </div>

        {skills.map((s, i) => {
          const Icon = icons[s.icon];
          const active = activeId === s.id;
          return (
            <div
              key={s.id}
              ref={(el) => {
                slotRefs.current[i] = el;
              }}
              className="orb-slot"
              data-active={active ? "true" : "false"}
            >
              <button
                type="button"
                className="orb-bubble"
                aria-expanded={active}
                onPointerEnter={() => enter(s.id)}
                onPointerLeave={leave}
                onFocus={() => enter(s.id)}
                onBlur={leave}
                onClick={() => setPinId((p) => (p === s.id ? null : s.id))}
              >
                <span className="orb-icon">
                  <svg
                    width="100%"
                    height="100%"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <Icon />
                  </svg>
                </span>
                <span className="orb-label">{s.label}</span>
              </button>
              <p className="orb-tip" role="tooltip">
                {s.desc}
              </p>
            </div>
          );
        })}
      </motion.div>
    </div>
  );
}