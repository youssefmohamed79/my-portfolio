"use client";

import { useState } from "react";
import { motion } from "framer-motion";

function HomeIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
      <path
        d="M4 11.5 12 5l8 6.5V19a1.5 1.5 0 0 1-1.5 1.5H15v-5h-6v5H5.5A1.5 1.5 0 0 1 4 19z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function ProjectsIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
      <rect x="4" y="4" width="7" height="7" rx="1.5" stroke="currentColor" strokeWidth="1.6" />
      <rect x="13" y="4" width="7" height="7" rx="1.5" stroke="currentColor" strokeWidth="1.6" />
      <rect x="4" y="13" width="7" height="7" rx="1.5" stroke="currentColor" strokeWidth="1.6" />
      <rect x="13" y="13" width="7" height="7" rx="1.5" stroke="currentColor" strokeWidth="1.6" />
    </svg>
  );
}

function MailIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
      <rect x="3" y="5.5" width="18" height="13" rx="2" stroke="currentColor" strokeWidth="1.6" />
      <path d="M3.5 7.5 12 13.5l8.5-6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

const items = [
  { key: "home", href: "#home", label: "Home", Icon: HomeIcon },
  { key: "projects", href: "#projects", label: "Projects", Icon: ProjectsIcon },
  { key: "contact", href: "#contact", label: "Contact", Icon: MailIcon },
];

export default function Navbar() {
  const [active, setActive] = useState("home");

  return (
    <div
      style={{
        position: "fixed",
        top: "26px",
        left: 0,
        right: 0,
        zIndex: 50,
        display: "flex",
        justifyContent: "center",
        padding: "0 20px",
      }}
    >
      <motion.nav
        initial={{ opacity: 0, y: -14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        style={{
          display: "inline-flex",
          alignItems: "center",
          gap: "6px",
          padding: "5px 10px",
          borderRadius: "999px",
          background: "rgba(237,227,207,0.07)",
          border: "1px solid rgba(237,227,207,0.16)",
          backdropFilter: "blur(22px)",
          WebkitBackdropFilter: "blur(22px)",
          boxShadow:
            "0 12px 44px rgba(0,0,0,0.4), inset 0 1px 0 rgba(237,227,207,0.14)",
        }}
      >
        {items.map(({ key, href, label, Icon }) => {
          const isActive = active === key;
          return (
            <a
              key={key}
              href={href}
              onClick={() => setActive(key)}
              aria-label={label}
              style={{
                position: "relative",
                width: "58px",
                height: "30px",
                borderRadius: "999px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: isActive ? "#ede3cf" : "rgba(237,227,207,0.6)",
                transition: "color 0.2s ease",
              }}
            >
              {isActive && (
                <motion.span
                  layoutId="dock-active"
                  style={{
                    position: "absolute",
                    inset: 0,
                    borderRadius: "999px",
                    background: "rgba(0,0,0,0.34)",
                    border: "1px solid rgba(237,227,207,0.08)",
                  }}
                  transition={{ type: "spring", stiffness: 420, damping: 36 }}
                />
              )}
              <span style={{ position: "relative", zIndex: 1, display: "flex" }}>
                <Icon />
              </span>
            </a>
          );
        })}
      </motion.nav>
    </div>
  );
}