"use client";

import { useEffect, useRef } from "react";
import type { CSSProperties } from "react";
import type { Project } from "./projects";
import SosDemo from "./SosDemo";
import "./book-spread.css";

function Flow({ title, steps, note, planned }: { title: string; steps: string[]; note: string; planned?: boolean }) {
  return (
    <figure className={`flow${planned ? " flow--planned" : ""}`}>
      <p className="flow-title">{title}</p>
      <ol>
        {steps.map((s) => (
          <li key={s}>{s}</li>
        ))}
      </ol>
      <figcaption>{note}</figcaption>
    </figure>
  );
}

function Visual({ id }: { id: Project["id"] }) {
  if (id === "emergency") return <SosDemo />;
  if (id === "gym")
    return (
      <Flow
        title="From sign-up to totals"
        steps={["Register or log in", "Manage your profile", "Add, list or remove workouts", "See total calories and average duration"]}
        note="A diagram of the app's features, not a screenshot."
      />
    );
  return (
    <Flow
      planned
      title="How it could work"
      steps={["Financial activity", "Python API", "AI layer", "Suggestions in a web app"]}
      note="A plan only. None of this is built yet."
    />
  );
}

/* A native modal dialog: it traps focus, closes on Escape and returns focus to the book */
export default function BookSpread({ project, onClose }: { project: Project; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = ref.current;
    if (dialog && !dialog.open) dialog.showModal();
  }, []);

  return (
    <dialog
      ref={ref}
      className="spread"
      aria-labelledby="spread-title"
      data-lenis-prevent
      onClose={onClose}
      onClick={(e) => e.target === ref.current && ref.current.close()}
      style={{ "--cover-color": project.frame } as CSSProperties}
    >
      <button type="button" className="spread-close" onClick={() => ref.current?.close()}>
        Close the book
      </button>
      <div className="spread-scroll">
      <div className="spread-book">
        <article className="spread-page spread-page--text">
          <p className="spread-status">{project.status}</p>
          <h3 id="spread-title">{project.name}</h3>
          <p className="spread-sub">{project.subtitle}</p>
          <p>{project.what}</p>
          <h4>{project.stepsLabel}</h4>
          <ul>
            {project.steps.map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ul>
          <h4>{project.stackLabel}</h4>
          <p className="spread-stack">{project.stack.join(" · ")}</p>
        </article>

        <div className="spread-page spread-page--visual">
          <Visual id={project.id} />
        </div>

        {/* The cover that swings open on large screens */}
        <span className="spread-leaf" aria-hidden="true">
          {project.coverTitle}
        </span>
      </div>
      </div>
    </dialog>
  );
}
