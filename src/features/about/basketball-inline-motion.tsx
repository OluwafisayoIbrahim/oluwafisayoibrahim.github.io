"use client";

import { useRef, useState } from "react";

export function BasketballInlineMotion() {
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [touchOpen, setTouchOpen] = useState(false);
  const [replayKey, setReplayKey] = useState(0);
  const touchActivation = useRef(false);
  const active = hovered || focused || touchOpen;

  function replay() {
    setReplayKey((key) => key + 1);
  }

  return (
    <div className="about-basketball-copy">
      <p>
        <button
          type="button"
          className="about-basketball-trigger"
          aria-expanded={active}
          aria-label="Basketball animation preview"
          onPointerEnter={(event) => {
            if (event.pointerType !== "touch") {
              setHovered(true);
              replay();
            }
          }}
          onPointerLeave={(event) => {
            if (event.pointerType !== "touch") setHovered(false);
          }}
          onFocus={() => {
            if (!touchActivation.current) {
              setFocused(true);
              replay();
            }
          }}
          onBlur={() => {
            touchActivation.current = false;
            setFocused(false);
            setTouchOpen(false);
          }}
          onPointerDown={(event) => {
            if (event.pointerType === "touch") {
              touchActivation.current = true;
              setTouchOpen((value) => !value);
              if (!touchOpen) replay();
            }
          }}
          onKeyDown={(event) => {
            if (event.key === "Escape") {
              setHovered(false);
              setFocused(false);
              setTouchOpen(false);
            }
          }}
        >
          Basketball
        </button>{" "}
        is another sport I enjoy playing and watching. In the NBA, I support the
        Golden State Warriors.
      </p>
      <div
        key={replayKey}
        className={`about-basketball-motion ${active ? "about-basketball-motion--active" : ""}`}
        aria-hidden="true"
      >
        <svg viewBox="0 0 160 80" className="about-basketball-art">
          <defs>
            <radialGradient id="about-ball-shade" cx="30%" cy="24%" r="78%">
              <stop offset="0" stopColor="#ffc878" />
              <stop offset=".48" stopColor="#e89142" />
              <stop offset="1" stopColor="#b95e25" />
            </radialGradient>
            <linearGradient id="about-backboard" x1="0" x2="1" y1="0" y2="1">
              <stop offset="0" stopColor="#fff" />
              <stop offset="1" stopColor="#dbe6f2" />
            </linearGradient>
          </defs>
          <path className="about-basketball-court" d="M5 69h150" />
          <ellipse className="about-basketball-shadow" cx="25" cy="68" rx="12" ry="2.4" />
          <path className="about-basketball-board-depth" d="m133 8 5 3v21l-5-2z" />
          <path className="about-basketball-board" d="M126 6h8v27h-8z" />
          <path className="about-basketball-board-box" d="M127.5 23h5v7h-5z" />
          <path className="about-basketball-rim-depth" d="m108 33 3 2h31l-3-2z" />
          <path className="about-basketball-rim" d="M108 32h32" />
          <path className="about-basketball-net" d="m111 34 5 17h16l5-17m-21 0 8 17m7-17-7 17m0-17v17m-10-11 15 11m5-11-15 11" />
          <path className="about-basketball-flight" d="M24 60 Q67 3 118 29" />
          <g className="about-basketball-ball">
            <circle cx="24" cy="60" r="10" />
            <path d="M14 60h20M24 50a13 13 0 0 1 0 20m0-20a13 13 0 0 0 0 20" />
            <ellipse className="about-basketball-ball-highlight" cx="20" cy="55" rx="2.5" ry="1.4" />
          </g>
          <path className="about-basketball-swish" d="M109 34q14 11 29 0" />
        </svg>
      </div>
    </div>
  );
}
