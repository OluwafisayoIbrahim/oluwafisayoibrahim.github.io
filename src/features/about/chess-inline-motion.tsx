"use client";

import { useEffect, useId, useRef, useState } from "react";

function square(file: number, rank: number) {
  const x = file - 4.5;
  const y = rank - 4.5;
  return `translate(${80 + 11 * x + 5 * y} ${40 + 2.5 * x - 5.5 * y})`;
}

function ChessSet() {
  const id = useId();
  const paint = (name: string) => `url(#${id}-${name})`;

  function piece(type: "bishop" | "pawn" | "king", light = false) {
    const finish = paint(light ? "ivory" : "ebony");
    const edge = light ? "#966939" : "#101b2b";
    const lip = light ? "#ffefbf" : "#8499ae";
    return (
      <g fill={finish} transform={type === "pawn" ? "scale(.83)" : undefined}>
        <ellipse cy=".2" rx="5.5" ry="2.6" fill={edge} />
        <path d="M-5.5 0Q-5.6-3 0-4Q5.6-3 5.5 0C5.5 3  -5.5 3 -5.5 0" />
        <ellipse cy="-2" rx="4.6" ry="1.8" fill={edge} />
        <ellipse cy="-2.6" rx="4.6" ry="1.8" />
        <path d="M-4-3Q-1.3-5-2-10H2Q1.3-5 4-3C3-1-3-1-4-3" />
        <ellipse cy="-9" rx="3.6" ry="1.5" fill={edge} />
        <ellipse cy="-9.7" rx="3.7" ry="1.5" />
        <path
          d="M-3.2-10Q-2-9-.4-9M-4-3Q-3-2-1-2"
          fill="none"
          stroke={lip}
          strokeWidth=".55"
        />
        {type === "pawn" ? (
          <circle cy="-13.4" r="4" fill={paint("pearl")} />
        ) : type === "king" ? (
          <>
            <path d="M-2.6-10L-4.6-16Q0-19 4.6-16L2.6-10Q0-9-2.6-10" />
            <ellipse cy="-16" rx="4.6" ry="1.6" fill={edge} />
            <path d="M-1-16V-19H-3V-21H-1V-23H1V-21H3V-19H1V-16Z" />
          </>
        ) : (
          <>
            <path
              fill={paint("mitre")}
              stroke="#91673e"
              strokeWidth=".45"
              d="M0-10C-6-11-5.8-16 0-22L1.9-20L-1-15.2L3.1-18.4C6-14 4.3-11 0-10Z"
            />
            <path fill="#69452c" d="M1.9-20L-1.6-14.3L3.1-18.4Z" />
            <circle cy="-22" r="1.65" fill={finish} />
          </>
        )}
      </g>
    );
  }

  const shadow = (
    <ellipse cx="1.5" cy=".6" rx="9" ry="3.6" fill={paint("shade")} />
  );
  return (
    <svg viewBox="0 0 160 80" width="100%" height="100%">
      <defs>
        {Object.entries({
          ivory: [
            "#ae804d",
            "#fff4cd",
            "#fffdf1",
            "#e7c48c",
            "#936335",
            "#dbb176",
          ],
          ebony: [
            "#172435",
            "#637b94",
            "#394e66",
            "#19273a",
            "#0a1322",
            "#354458",
          ],
          rim: [
            "#52657b",
            "#29394d",
            "#61748c",
            "#27364b",
            "#162338",
            "#394e66",
          ],
        }).map(([name, colors]) => (
          <linearGradient key={name} id={`${id}-${name}`}>
            {colors.map((color, i) => (
              <stop key={i} offset={i / 5} stopColor={color} />
            ))}
          </linearGradient>
        ))}
        <radialGradient id={`${id}-pearl`} cx=".3" cy=".22" r=".79">
          <stop stopColor="#aabdcf" />
          <stop offset=".3" stopColor="#445a72" />
          <stop offset=".85" stopColor="#101b2d" />
          <stop offset="1" stopColor="#263549" />
        </radialGradient>
        <radialGradient id={`${id}-mitre`} cx=".3" cy=".38" r=".72">
          <stop stopColor="white" />
          <stop offset=".45" stopColor="#fff2cb" />
          <stop offset=".85" stopColor="#c2925e" />
          <stop offset="1" stopColor="#905c33" />
        </radialGradient>
        <radialGradient id={`${id}-shade`}>
          <stop stopColor="#10192a" stopOpacity=".88" />
          <stop offset=".55" stopColor="#162335" stopOpacity=".48" />
          <stop offset="1" stopColor="#152032" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${id}-light`} x2="1" y2="1">
          <stop stopColor="white" stopOpacity=".32" />
          <stop offset="1" stopColor="#653f23" stopOpacity=".12" />
        </linearGradient>
      </defs>
      <g transform="translate(80 40) matrix(11 2.5 5 -5.5 0 0)">
        <rect
          x="-4.25"
          y="-4.25"
          width="8.5"
          height="8.5"
          fill={paint("rim")}
          transform="translate(.27 -.6)"
        />
        <path d="M-4.25-4.25H4.25L4.52-4.85H-3.98Z" fill="#354960" />
        <path d="M4.25-4.25V4.25L4.52 3.65V-4.85Z" fill="#18263a" />
        <rect
          x="-4.25"
          y="-4.25"
          width="8.5"
          height="8.5"
          fill={paint("rim")}
          stroke="#9ba9b7"
          strokeWidth=".06"
        />
        <rect x="-4.06" y="-4.06" width="8.12" height="8.12" fill="#d9b985" />
        <rect x="-4" y="-4" width="8" height="8" fill="#fff2d8" />
        {Array.from({ length: 32 }, (_, i) => {
          const row = Math.floor(i / 4);
          return (
            <rect
              key={i}
              x={2 * (i % 4) + (row % 2) - 4}
              y={row - 4}
              width="1"
              height="1"
              fill="#567599"
            />
          );
        })}
        <rect x="-4" y="-4" width="8" height="8" fill={paint("light")} />
        <rect
          className="about-chess-start"
          x="-2"
          y="-4"
          width="1"
          height="1"
          fill="#71baff"
        />
        <rect
          className="about-chess-end"
          x="1"
          y="-1"
          width="1"
          height="1"
          fill="#73c2ff"
        />
      </g>
      <g transform={square(4, 6)}>
        {shadow}
        {piece("king")}
      </g>
      <g transform={square(2, 5)}>
        {shadow}
        {piece("pawn")}
      </g>
      <g transform={square(7, 7)}>
        {shadow}
        {piece("pawn")}
      </g>
      <g transform={square(6, 4)}>
        <g className="about-chess-pawn">
          {shadow}
          {piece("pawn")}
        </g>
      </g>
      <g transform={square(3, 1)}>
        <g className="about-chess-slide">
          <g className="about-chess-contact">{shadow}</g>
          <g className="about-chess-lift">{piece("bishop", true)}</g>
        </g>
      </g>
      <g transform={square(8, 2)}>
        {shadow}
        {piece("king", true)}
      </g>
    </svg>
  );
}

export function ChessInlineMotion({ children }: { children: string }) {
  const [before, after] = children.split("chess");
  const [active, setActive] = useState<"hover" | "focus" | "touch" | null>(
    null,
  );
  const trigger = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (!active) return;
    function dismiss(event: KeyboardEvent) {
      if (event.key === "Escape") setActive(null);
    }
    function outside(event: PointerEvent) {
      if (event.target !== trigger.current) setActive(null);
    }
    document.addEventListener("keydown", dismiss);
    document.addEventListener("pointerdown", outside);
    return () => {
      document.removeEventListener("keydown", dismiss);
      document.removeEventListener("pointerdown", outside);
    };
  }, [active]);

  return (
    <div className="about-chess-copy">
      <p>
        {before}
        <button
          ref={trigger}
          type="button"
          className="about-chess-trigger"
          aria-expanded={!!active}
          onPointerEnter={(e) => {
            if (e.pointerType !== "touch") setActive("hover");
          }}
          onPointerLeave={() => {
            if (active === "hover")
              setActive(
                trigger.current?.matches(":focus-visible") ? "focus" : null,
              );
          }}
          onFocus={(e) => {
            if (e.currentTarget.matches(":focus-visible")) setActive("focus");
          }}
          onBlur={() => setActive(null)}
          onClick={(e) => {
            if (e.detail === 0) setActive("focus");
            else if (active !== "hover")
              setActive(active === "touch" ? null : "touch");
          }}
        >
          chess
        </button>
        {after}
      </p>
      <div className="about-chess-motion" aria-hidden="true">
        {active && <ChessSet key={active} />}
      </div>
    </div>
  );
}
