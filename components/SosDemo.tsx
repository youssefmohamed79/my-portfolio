"use client";

import { useEffect, useState } from "react";

/* A web redraw of the app's layout XML and SosActivity flow. It never sends or dials anything. */
const cards = [
  ["🚓", "POLICE", "#2979ff", "#82b1ff"],
  ["🚒", "FIRE DEPT.", "#ff6d00", "#ffab40"],
  ["🏥", "HOSPITAL", "#00e676", "#69f0ae"],
  ["🚗", "CAR HELP", "#b388ff", "#d1c4e9"],
];

export default function SosDemo() {
  // null = home screen, 5..1 = countdown, 0 = message preview
  const [count, setCount] = useState<number | null>(null);

  useEffect(() => {
    if (!count) return;
    const timer = window.setTimeout(() => setCount(count - 1), 1000);
    return () => window.clearTimeout(timer);
  }, [count]);

  return (
    <figure className="sos">
      <div className="sos-phone">
        {count === null && (
          <>
            <p className="sos-title">EMERGENCY</p>
            <p className="sos-tag">HELP IS ONE TAP AWAY</p>
            <div className="sos-grid" aria-hidden="true">
              {cards.map(([icon, label, line, text]) => (
                <span key={label} style={{ borderColor: line, color: text }}>
                  <b>{icon}</b>
                  {label}
                </span>
              ))}
            </div>
            <button type="button" className="sos-button" onClick={() => setCount(5)}>
              SOS<small>TAP FOR HELP</small>
            </button>
            <span className="sos-bt" aria-hidden="true">📶 BLUETOOTH</span>
          </>
        )}

        {!!count && (
          <div className="sos-center">
            <p className="sos-sending">SENDING SOS IN</p>
            <p className="sos-count" role="timer">{count}</p>
            <button type="button" className="sos-cancel" autoFocus onClick={() => setCount(null)}>
              CANCEL
            </button>
          </div>
        )}

        {count === 0 && (
          <div className="sos-center">
            <p className="sos-sending">MESSAGE PREVIEW</p>
            <p className="sos-sms" role="status">
              EMERGENCY! I pressed the SOS button. I need help. Name: Sample User. Blood type: A+. My location:
              [Google Maps link]
            </p>
            <p className="sos-note">Demo only: nothing was sent.</p>
            <button type="button" className="sos-cancel" autoFocus onClick={() => setCount(null)}>
              START OVER
            </button>
          </div>
        )}
      </div>
      <figcaption>Press SOS. Interactive recreation from the app&rsquo;s layout files, with sample data.</figcaption>
    </figure>
  );
}
