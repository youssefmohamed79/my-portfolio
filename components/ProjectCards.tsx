"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { CSSProperties, ReactElement } from "react";
import "./project-cards.css";
import Parallax from "./Parallax";

const ACCENT = "#b5562e";
const INK = "#2b2118";

type MotifProps = { ink: string; accent: string };

/* Original cover illustrations, drawn on a 672 x 1000 canvas */
function EmergencyMotif({ ink, accent }: MotifProps) {
  return (
    <g fill="none" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="336" cy="650" r="170" stroke={accent} strokeWidth="3" opacity="0.35" />
      <circle cx="336" cy="650" r="130" stroke={accent} strokeWidth="3.5" opacity="0.55" />
      <circle cx="336" cy="650" r="90" stroke={accent} strokeWidth="4.5" opacity="0.85" />
      <circle cx="336" cy="650" r="44" fill={accent} stroke="none" />
      <path d="M142 650h26M504 650h26M336 446v26M336 828v26" stroke={ink} strokeWidth="5" />
      <path d="M96 650H262L290 590L336 722L378 650H576" stroke={ink} strokeWidth="6" />
    </g>
  );
}

function GymMotif({ ink, accent }: MotifProps) {
  const plate = { stroke: ink, strokeWidth: 5, fill: "rgba(43,33,24,0.08)" };
  return (
    <g strokeLinecap="round" strokeLinejoin="round">
      <line x1="170" y1="650" x2="502" y2="650" stroke={ink} strokeWidth="14" />
      <rect x="100" y="560" width="36" height="180" rx="9" {...plate} />
      <rect x="142" y="590" width="28" height="120" rx="7" {...plate} />
      <rect x="502" y="590" width="28" height="120" rx="7" {...plate} />
      <rect x="536" y="560" width="36" height="180" rx="9" {...plate} />
      <path d="M170 785Q336 850 502 785" fill="none" stroke={accent} strokeWidth="4" strokeDasharray="4 12" />
    </g>
  );
}

function FinMotif({ ink, accent }: MotifProps) {
  const bars = [
    { x: 179, h: 110 },
    { x: 264, h: 190 },
    { x: 349, h: 150 },
    { x: 434, h: 260 },
  ];
  return (
    <g strokeLinecap="round" strokeLinejoin="round">
      <path d="M130 800H542" fill="none" stroke={ink} strokeWidth="5" />
      {bars.map((b) => (
        <rect
          key={b.x}
          x={b.x}
          y={800 - b.h}
          width="60"
          height={b.h}
          fill="rgba(43,33,24,0.08)"
          stroke={ink}
          strokeWidth="4"
        />
      ))}
      <polyline points="209,660 294,580 379,620 464,510" fill="none" stroke={accent} strokeWidth="6" />
      <path d="M464 510L540 440" fill="none" stroke={accent} strokeWidth="4" strokeDasharray="4 12" />
      <circle cx="464" cy="510" r="14" fill={accent} />
    </g>
  );
}

type Project = {
  id: string;
  slot: "left" | "center" | "right";
  numeral: string;
  coverTitle: string; // use \n for line breaks on the cover
  name: string; // plain name shown in the detail page
  subtitle: string;
  footer: string;
  frame: string;
  textInk: string;
  delay: string;
  what: string;
  steps: string[];
  stack: string[];
  Motif: (props: MotifProps) => ReactElement;
};

/* Edit the text in this list to change what each book says */
const projects: Project[] = [
  {
    id: "gym",
    slot: "left",
    numeral: "I",
    coverTitle: "Gym\nFitness\nTracker",
    name: "Gym Fitness Tracker",
    subtitle: "Track workouts and calories.",
    footer: "Java · Android · OOP",
    frame: "#363126",
    textInk: "#31291e",
    delay: "0.25s",
    what:
      "A group-built Android fitness app in Java. I served as team leader, coordinating tasks and supporting the team through delivery.",
    steps: [
      "Users register, log in, and manage their profile information.",
      "Workouts can be added to a history, listed, and removed.",
      "Total calories and average workout duration are calculated from that history.",
      "The app is organized with object-oriented classes and Android Studio activities.",
    ],
    stack: ["Java", "Android Studio", "OOP"],
    Motif: GymMotif,
  },
  {
    id: "emergency",
    slot: "center",
    numeral: "II",
    coverTitle: "Emergency\nAssistance",
    name: "Emergency Assistance App",
    subtitle: "One button to get help fast.",
    footer: "Java · Android · SMS",
    frame: "#945a3e",
    textInk: "#4b281a",
    delay: "0s",
    what:
      "An Android app that puts help one tap away. A pulsing SOS button starts a countdown, then alerts your saved contacts by SMS.",
    steps: [
      "Interface: dark neon XML layouts with a sidebar and a pulsing SOS button.",
      "State: intents and extras move data between screens, and a timer drives the SOS countdown.",
      "Services: Android's built-in SMS, GPS, dialer, camera, and Maps. There is no server.",
      "Storage: SharedPreferences keeps the medical report on the phone, and MediaStore saves the photos.",
      "Also includes one-tap calls, hospital navigation, and a nearby gas station search.",
    ],
    stack: ["Java", "Android Studio", "Intents", "SMS"],
    Motif: EmergencyMotif,
  },
  {
    id: "finsight",
    slot: "right",
    numeral: "III",
    coverTitle: "FinSight\nAI",
    name: "FinSight AI",
    subtitle: "Spending, understood and predicted.",
    footer: "React · Python · AI",
    frame: "#566044",
    textInk: "#293024",
    delay: "0.4s",
    what:
      "FinSight AI connects to a user's financial activity, understands their spending habits, predicts upcoming expenses, and provides personalized insights through an intelligent assistant.",
    steps: [
      "A React frontend shows the user's financial activity and the assistant's insights.",
      "A Python API connects that data to the AI layer.",
      "The AI model learns spending habits and predicts upcoming expenses.",
      "An intelligent assistant turns those predictions into personalized advice.",
    ],
    stack: ["React", "Python", "AI API"],
    Motif: FinMotif,
  },
];

export default function ProjectCards() {
  const stageRef = useRef<HTMLElement>(null);
  const closeTimer = useRef(0);
  const [activeId, setActiveId] = useState<string | null>(null);
  const [isOpen, setIsOpen] = useState(false);

  const active = projects.find((p) => p.id === activeId) ?? null;

  const openBook = useCallback((id: string) => {
    window.clearTimeout(closeTimer.current);
    setActiveId(id);
    // Wait one frame so the closed state paints first, then the opening transition runs
    requestAnimationFrame(() => setIsOpen(true));
  }, []);

  const closeBook = useCallback(() => {
    setIsOpen(false);
    window.clearTimeout(closeTimer.current);
    // Keep the content mounted until the closing animation finishes
    closeTimer.current = window.setTimeout(() => setActiveId(null), 1100);
  }, []);

  // Escape closes the open book
  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeBook();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isOpen, closeBook]);

  // Clear the timer on unmount
  useEffect(() => {
    return () => window.clearTimeout(closeTimer.current);
  }, []);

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
      { threshold: 0.35 }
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
    <section
      id="projects"
      ref={stageRef}
      className="pc-stage"
      data-open={isOpen ? "true" : "false"}
      aria-label="Selected projects"
    >
            <Parallax className="pc-layer pc-layer--glow" from={-200} to={200}>
        <div className="pc-glow" />
      </Parallax>
      <Parallax className="pc-layer pc-layer--word" from={-110} to={110}>
        <h2 className="pc-word">Projects</h2>
      </Parallax>

            <Parallax className="pc-layer pc-layer--gallery" from={70} to={-70}>
      <div className="pc-gallery">
        {projects.map((project) => {
          const { Motif } = project;
          const isSelected = activeId === project.id;
          const isHidden = isOpen && !isSelected;

          return (
            <button
              key={project.id}
              type="button"
              className={`pc-card${isSelected ? " is-selected" : ""}`}
              data-slot={project.slot}
              disabled={isHidden}
              aria-label={`Open ${project.name}`}
              onClick={() => (isOpen ? closeBook() : openBook(project.id))}
              style={
                {
                  "--cover-color": project.frame,
                  "--cover-ink": project.textInk,
                  "--d": project.delay,
                } as CSSProperties
              }
            >
              <span className="pc-book" aria-hidden="true">
                <span className="pc-shadow" />
                <span className="pc-back" />
                <span className="pc-pages" />
                <span className="pc-front">
                  <svg className="pc-art" viewBox="0 0 672 1000" preserveAspectRatio="none">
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
                    <Motif ink={INK} accent={ACCENT} />
                  </svg>

                  <span className="pc-copy">
                    <span className="pc-kicker">Project · {project.numeral}</span>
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

      {active && (

      
        <article
                    className="pc-detail"
          data-lenis-prevent
          aria-hidden={!isOpen}
          inert={!isOpen}
          aria-label={`${active.name} details`}
        >
          <button type="button" className="pc-back-btn" onClick={closeBook}>
            Close the book
          </button>
          <p className="pc-d-kicker">Project · {active.numeral}</p>
          <h3 className="pc-d-title">{active.name}</h3>
          <p className="pc-d-sub">{active.subtitle}</p>
          <p className="pc-d-what">{active.what}</p>
          <h4 className="pc-d-label">How I built it</h4>
          <ol className="pc-d-steps">
            {active.steps.map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ol>
          <p className="pc-d-stack">{active.stack.join(" · ")}</p>
        </article>
      )}
    </section>
  );
}