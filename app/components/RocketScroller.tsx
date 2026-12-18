"use client";

import { useEffect, useRef, useState } from "react";

export default function RocketScroller() {
  const [visible, setVisible] = useState(false);
  const [direction, setDirection] = useState<"up" | "down">("up");
  const [launching, setLaunching] = useState(false);
  const [progress, setProgress] = useState(0);
  const lastY = useRef(0);

  useEffect(() => {
    const handleScroll = () => {
      const y = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? Math.min(1, Math.max(0, y / docHeight)) : 0;

      setProgress(pct);
      setVisible(y > 220);

      if (Math.abs(y - lastY.current) > 4) {
        setDirection(y > lastY.current && pct < 0.92 ? "down" : "up");
        lastY.current = y;
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleClick = () => {
    setLaunching(true);
    window.scrollTo({ top: 0, behavior: "smooth" });
    window.setTimeout(() => setLaunching(false), 750);
  };

  return (
    <button
      type="button"
      className={`rocket-scroller ${visible ? "is-visible" : ""} ${
        direction === "down" ? "is-down" : "is-up"
      } ${launching ? "is-launching" : ""}`}
      onClick={handleClick}
      aria-label="Launch back to top"
      title={`Back to top (${Math.round(progress * 100)}%)`}
    >
      <svg
        className="rocket-ring"
        viewBox="0 0 56 56"
        aria-hidden="true"
      >
        <circle className="rocket-ring-bg" cx="28" cy="28" r="24" />
        <circle
          className="rocket-ring-fg"
          cx="28"
          cy="28"
          r="24"
          style={{
            strokeDasharray: 150.8,
            strokeDashoffset: 150.8 * (1 - progress),
          }}
        />
      </svg>

      <span className="rocket-body-wrap" aria-hidden="true">
        <svg viewBox="0 0 32 32" width="22" height="22" fill="none">
          {/* Flame */}
          <path
            className="rocket-flame"
            d="M13 24 C14 27, 15.5 29.5, 16 30.5 C16.5 29.5, 18 27, 19 24 Z"
            fill="#F3C943"
          />
          {/* Side fins */}
          <path
            d="M10.5 18 L6.5 23 L11 22 Z M21.5 18 L25.5 23 L21 22 Z"
            fill="#7654D6"
          />
          {/* Rocket body */}
          <path
            d="M16 3.5 C12 8.5, 10.5 14, 10.5 20.5 C10.5 22, 11.5 23.2, 13 23.2 H19 C20.5 23.2, 21.5 22, 21.5 20.5 C21.5 14, 20 8.5, 16 3.5 Z"
            fill="currentColor"
          />
          {/* Window */}
          <circle cx="16" cy="13.5" r="2.6" fill="#FFFFFF" />
        </svg>
      </span>
    </button>
  );
}
