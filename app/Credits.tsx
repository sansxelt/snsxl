"use client";

import { useRef, useState, type KeyboardEvent } from "react";
import "./credits.css";

const credits = [
  { name: "Tiny Lab Studios", role: "Co-founder and CTO", file: "tiny-lab-role.jpg", alt: "Tiny Lab Studios owners list" },
  { name: "Evade", role: "Technical contributor", file: "evade-role.jpg", alt: "December 2023 contributor announcement for Evade" },
  { name: "Quataun", role: "Operations manager", file: "quataun-role.jpg", alt: "Quataun operations role in the studio roster" },
  { name: "SecretVerse Studio", role: "QA manager", file: "secretverse-role.jpg", alt: "SecretVerse Studio quality assurance role in the studio roster" },
  { name: "Game templates", role: "Creator", file: "roblox-templates.png", alt: "Find the Button, Scroll and Grow a Farm game templates" },
];

export default function Credits({ basePath }: { basePath: string }) {
  const [active, setActive] = useState(0);
  const tabs = useRef<HTMLDivElement>(null);

  function navigate(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    const count = credits.length;
    let next;
    switch (event.key) {
      case "ArrowDown": next = (index + 1) % count; break;
      case "ArrowUp": next = (index + count - 1) % count; break;
      case "Home": next = 0; break;
      case "End": next = count - 1; break;
      default: return;
    }
    event.preventDefault();
    setActive(next);
    tabs.current?.querySelectorAll("button")[next]?.focus({ preventScroll: true });
  }

  return (
    <div className="credits">
      <div className="credits-list" role="tablist" aria-label="Game credits" aria-orientation="vertical" ref={tabs}>
        {credits.map(({ name, role }, i) => (
          <button key={name} type="button" role="tab" id={`credit-${i}`} aria-controls={`record-${i}`}
            aria-selected={active === i} tabIndex={active === i ? 0 : -1}
            onClick={() => setActive(i)} onKeyDown={event => navigate(event, i)}>
            <span>{name}</span>
            <small>{role}</small>
            <svg aria-hidden="true" viewBox="0 0 20 20"><path d="M3 10h14m-6-6 6 6-6 6" /></svg>
          </button>
        ))}
      </div>
      <div className="credits-view">
        {credits.map(({ file, alt }, i) => (
          <div key={file} role="tabpanel" id={`record-${i}`} aria-labelledby={`credit-${i}`} hidden={active !== i}>
            <a href={`${basePath}/${file}`} target="_blank" rel="noopener noreferrer" aria-label={`Open ${alt} in a new tab`}>
              <img src={`${basePath}/${file}`} alt={alt} loading="lazy" decoding="async" />
              <svg aria-hidden="true" viewBox="0 0 20 20"><path d="M4 16 16 4M5 4h11v11" /></svg>
            </a>
          </div>
        ))}
      </div>
    </div>
  );
}
