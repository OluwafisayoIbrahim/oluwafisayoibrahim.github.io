"use client";

import { useEffect, useRef, useState } from "react";
import { createPitch, duration } from "./football-pitch";

function FreeKick() {
  const canvas = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const draw = createPitch(canvas.current!);
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    function play() {
      cancelAnimationFrame(frame);
      if (reduced.matches) {
        draw(duration);
        return;
      }
      const start = performance.now();
      function tick(now: number) {
        const elapsed = Math.min(duration, now - start);
        draw(elapsed);
        if (elapsed < duration) frame = requestAnimationFrame(tick);
      }
      tick(start);
    }
    play();
    reduced.addEventListener("change", play);
    return () => {
      cancelAnimationFrame(frame);
      reduced.removeEventListener("change", play);
    };
  }, []);
  return <canvas width={480} height={240} ref={canvas} />;
}

export function FootballInlineMotion({ children }: { children: string }) {
  const [before, after] = children.split("football");
  const [active, setActive] = useState<"hover" | "touch" | "focus" | null>(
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
    <div className="about-football-copy">
      <p>
        {before}
        <button
          type="button"
          className="about-football-trigger"
          ref={trigger}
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
          football
        </button>
        {after}
      </p>
      <div aria-hidden="true" className="about-football-motion">
        {active && <FreeKick key={active} />}
      </div>
    </div>
  );
}
