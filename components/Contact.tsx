"use client";

import { useState } from "react";
import Image from "next/image";
import type { FormEvent, ReactNode } from "react";
import "./contact.css";
import Parallax from "./Parallax";

const EMAIL = "Youssefm.aly5@gmail.com";
const GITHUB = "https://github.com/youssefmohamed79";
const LINKEDIN = "https://www.linkedin.com/in/youssef-m-aly/";

function Svg({ children, size = 20 }: { children: ReactNode; size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {children}
    </svg>
  );
}

function ChatIcon() {
  return (
    <svg className="ct-head-icon" viewBox="0 0 96 96" fill="none" aria-hidden="true">
      <path d="M14 36c0-8 6-14 14-14h26c8 0 14 6 14 14v12c0 8-6 14-14 14H34L22 72v-10c-4-2-8-6-8-12V36Z" fill="#89946f" opacity=".85" />
      <path d="M40 22c0-8 6-14 14-14h22c8 0 14 6 14 14v14c0 8-6 14-14 14h-2l-10 10v-10h-2c-8 0-14-6-14-14V22Z" fill="#c3a47b" />
      <circle cx="58" cy="30" r="3" fill="#29251d" />
      <circle cx="68" cy="30" r="3" fill="#29251d" />
      <circle cx="78" cy="30" r="3" fill="#29251d" />
    </svg>
  );
}

export default function Contact() {
  const [status, setStatus] = useState("");
  const [copied, setCopied] = useState("");

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied("Copied");
    } catch {
      setCopied("Could not copy. Select the address instead.");
    }
  }

  /* No server: this opens the visitor's email app with the message filled in */
  function sendMessage(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = String(data.get("name") ?? "");
    const from = String(data.get("email") ?? "");
    const message = String(data.get("message") ?? "");
    const subject = `Portfolio message from ${name}`;
    const body = `${message}\n\n${name} (${from})`;
    window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setStatus(`Your email app should open with the message. If nothing happens, copy ${EMAIL} and write to me directly.`);
  }

  return (
    <section id="contact" className="ct" aria-labelledby="contact-title">
      <div className="ct-wrap">
                <Parallax mode="arrive" from={40} to={0}>
        <div className="ct-head">
          <ChatIcon />
          <div>
            <h2 id="contact-title" className="ct-title">Let&rsquo;s Talk</h2>
            <p className="ct-lead">
              Have questions or opportunities?
              <br />
              Feel free to reach out!
            </p>
            <div className="ct-email">
              <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
              <button type="button" onClick={copyEmail}>Copy email</button>
              <span role="status">{copied}</span>
            </div>
                    </div>
        </div>
        </Parallax>

        <Parallax mode="arrive" from={60} to={0}>
        <div className="ct-main">

        
          {/* CV card */}
          <div className="ct-card">
            <div className="ct-card-head">
              <h3 className="ct-card-title">
                <Svg size={22}>
                  <path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z" />
                  <path d="M14 3v6h6" />
                </Svg>
                My CV
              </h3>
              <a className="ct-icon-btn" href="/cv.pdf" target="_blank" rel="noopener noreferrer" aria-label="Open CV in a new tab">
                <Svg size={18}>
                  <path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7" />
                </Svg>
              </a>
            </div>

            {/* shortcut: a picture of page 1; re-render public/cv-preview.png when the CV changes */}
            <a className="ct-cv-frame" href="/cv.pdf" target="_blank" rel="noopener noreferrer">
              <Image src="/cv-preview.png" alt="Preview of page 1 of my CV. Opens the PDF." width={980} height={1268} sizes="(max-width: 900px) 90vw, 500px" />
            </a>

            <a className="ct-download" href="/cv.pdf" download>
              <Svg size={20}>
                <path d="M12 3v12M7 10l5 5 5-5M4 21h16" />
              </Svg>
              Download My CV
            </a>
          </div>

          {/* Form card */}
          <div className="ct-card">
            <div className="ct-card-head">
              <h3 className="ct-card-title">
                <Svg size={24}>
                  <rect x="3" y="5" width="18" height="14" rx="2" />
                  <path d="M3.5 7.5 12 13l8.5-5.5" />
                </Svg>
                Send me a message
              </h3>
            </div>

            <form className="ct-form" onSubmit={sendMessage}>
              <div className="ct-row">
                <div className="ct-field">
                  <label htmlFor="ct-name">Name</label>
                  <input id="ct-name" name="name" type="text" placeholder="Your name" autoComplete="name" required />
                </div>
                <div className="ct-field">
                  <label htmlFor="ct-email">Email</label>
                  <input id="ct-email" name="email" type="email" placeholder="your@email.com" autoComplete="email" required />
                </div>
              </div>

              <div className="ct-field">
                <label htmlFor="ct-message">Message</label>
                <textarea id="ct-message" name="message" placeholder="How can I help you?" required />
              </div>

              <button className="ct-send" type="submit">
                Open in email app
              </button>
              <p className="ct-status" role="status">{status}</p>
            </form>
          </div>
                </div>
        </Parallax>

        {/* Link cards */}
        <Parallax mode="arrive" from={70} to={0}>
        <div className="ct-links">
          <a className="ct-link" href={LINKEDIN} target="_blank" rel="noopener noreferrer">
            <span className="ct-link-badge">
              <Svg size={30}>
                <rect x="3" y="3" width="18" height="18" rx="3" />
                <path d="M8 10v7M8 7v.01M12 17v-4a2 2 0 0 1 4 0v4M12 10v7" />
              </Svg>
            </span>
            <span className="ct-link-text">
              <strong>LinkedIn</strong>
              <span>Connect with me professionally</span>
            </span>
            <span className="ct-arrow">
              <Svg size={18}>
                <path d="M7 17 17 7M9 7h8v8" />
              </Svg>
            </span>
          </a>

          <a className="ct-link" href={GITHUB} target="_blank" rel="noopener noreferrer">
            <span className="ct-link-badge">
              <Svg size={30}>
                <path d="M9 19c-4.3 1.4-4.3-2.5-6-3m12 5v-3.5c0-1 .1-1.4-.5-2 2.8-.3 5.5-1.4 5.5-6a4.6 4.6 0 0 0-1.3-3.2 4.2 4.2 0 0 0-.1-3.2s-1-.3-3.4 1.3a11.7 11.7 0 0 0-6.2 0C6.5 2.8 5.5 3.1 5.5 3.1a4.2 4.2 0 0 0-.1 3.2A4.6 4.6 0 0 0 4.1 9.5c0 4.6 2.7 5.7 5.5 6-.6.6-.6 1.2-.5 2V21" />
              </Svg>
            </span>
            <span className="ct-link-text">
              <strong>GitHub</strong>
              <span>Explore my projects</span>
            </span>
            <span className="ct-arrow">
              <Svg size={18}>
                <path d="M7 17 17 7M9 7h8v8" />
              </Svg>
            </span>
          </a>

          <a className="ct-link" href={`mailto:${EMAIL}`}>
            <span className="ct-link-badge">
              <Svg size={30}>
                <rect x="3" y="5" width="18" height="14" rx="2" />
                <path d="M3.5 7.5 12 13l8.5-5.5" />
              </Svg>
            </span>
            <span className="ct-link-text">
              <strong>Email</strong>
              <span>Send me an email</span>
            </span>
            <span className="ct-arrow">
              <Svg size={18}>
                <path d="M7 17 17 7M9 7h8v8" />
              </Svg>
            </span>
          </a>
                </div>
        </Parallax>

        <footer className="ct-foot">
          <span>Youssef Mohamed</span>
          <a href="#home">Back to top</a>
        </footer>
      </div>
    </section>
  );
}