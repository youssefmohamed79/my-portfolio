"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import "./navbar.css";

const items = [
  { id: "home", label: "Home" },
  { id: "projects", label: "Projects" },
  { id: "background", label: "Background" },
  { id: "contact", label: "Contact" },
];

export default function Navbar() {
  const [active, setActive] = useState("home");

  // The section crossing the middle of the screen is the current one
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(e.target.id);
      },
      { rootMargin: "-50% 0px -50% 0px" }
    );
    for (const { id } of items) {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    }
    return () => observer.disconnect();
  }, []);

  return (
    <div className="dock-wrap">
      <nav className="dock" aria-label="Main">
        {items.map(({ id, label }) => (
          <a key={id} href={`#${id}`} className="dock-link" aria-current={active === id ? "location" : undefined}>
            {active === id && (
              <motion.span
                layoutId="dock-active"
                className="dock-pill"
                transition={{ type: "spring", stiffness: 420, damping: 36 }}
              />
            )}
            <span className="dock-label">{label}</span>
          </a>
        ))}
      </nav>
    </div>
  );
}
