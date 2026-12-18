"use client";

import { useEffect, useRef, useState } from "react";

export default function RocketScroller() {
  const [visible, setVisible] = useState(false);
  const [direction, setDirection] = useState<"up" | "down">("up");
  const [isMoving, setIsMoving] = useState(false);
  const [isLanding, setIsLanding] = useState(false);
  const [launching, setLaunching] = useState(false);
  const [progress, setProgress] = useState(0);
  const lastY = useRef(0);
  const stopTimer = useRef<number | null>(null);
  const landTimer = useRef<number | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      const y = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? Math.min(1, Math.max(0, y / docHeight)) : 0;

      setProgress(pct);
      setVisible(y > 160);

      if (Math.abs(y - lastY.current) > 2) {
        setDirection(y > lastY.current && pct < 0.94 ? "down" : "up");
        setIsMoving(true);
        setIsLanding(false);
        lastY.current = y;
      }

      if (stopTimer.current !== null) window.clearTimeout(stopTimer.current);
      stopTimer.current = window.setTimeout(() => {
        setIsMoving(false);
        setIsLanding(true);
        if (landTimer.current !== null) window.clearTimeout(landTimer.current);
        landTimer.current = window.setTimeout(() => setIsLanding(false), 520);
      }, 180);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => {
      window.removeEventListener("scroll", handleScroll);
      if (stopTimer.current !== null) window.clearTimeout(stopTimer.current);
      if (landTimer.current !== null) window.clearTimeout(landTimer.current);
    };
  }, []);

  const handleClick = () => {
    setDirection("up");
    setLaunching(true);
    window.scrollTo({ top: 0, behavior: "smooth" });
    window.setTimeout(() => {
      setLaunching(false);
      setIsLanding(true);
      window.setTimeout(() => setIsLanding(false), 520);
    }, 820);
  };

  return (
    <button
      type="button"
      className={[
        "rocket-scroller",
        visible ? "is-visible" : "",
        direction === "down" ? "is-down" : "is-up",
        isMoving ? "is-firing" : "",
        isLanding ? "is-landing" : "",
        launching ? "is-launching" : "",
      ]
        .filter(Boolean)
        .join(" ")}
      onClick={handleClick}
      aria-label="Launch back to top"
      title={`Back to top (${Math.round(progress * 100)}%)`}
    >
      {/* Landing shockwave ring */}
      <span className="rocket-shockwave" aria-hidden="true" />

      {/* Progress ring */}
      <svg className="rocket-ring" viewBox="0 0 60 60" aria-hidden="true">
        <circle className="rocket-ring-bg" cx="30" cy="30" r="26" />
        <circle
          className="rocket-ring-fg"
          cx="30"
          cy="30"
          r="26"
          style={{
            strokeDasharray: 163.36,
            strokeDashoffset: 163.36 * (1 - progress),
          }}
        />
      </svg>

      {/* Rocket + live flame & smoke puffs */}
      <span className="rocket-body-wrap" aria-hidden="true">
        <span className="rocket-smoke smoke-1" />
        <span className="rocket-smoke smoke-2" />
        <span className="rocket-smoke smoke-3" />

        <svg viewBox="0 0 36 42" width="26" height="30" fill="none">
          {/* Outer fiery thruster */}
          <path
            className="rocket-flame-outer"
            d="M12.5 25 C12.5 31, 15.5 37, 18 40.5 C20.5 37, 23.5 31, 23.5 25 Z"
            fill="#FF6B2B"
          />
          {/* Inner hot yellow flame */}
          <path
            className="rocket-flame-inner"
            d="M14.8 25 C14.8 29, 16.5 33.5, 18 35.8 C19.5 33.5, 21.2 29, 21.2 25 Z"
            fill="#F3C943"
          />
          {/* Side fins */}
          <path
            d="M11.5 18.5 L6 24.5 L12.5 23.5 Z M24.5 18.5 L30 24.5 L23.5 23.5 Z"
            fill="#7654D6"
          />
          {/* Body */}
          <path
            d="M18 3 C13.5 8.5, 11.5 14.5, 11.5 21.5 C11.5 23.5, 12.8 25, 14.5 25 H21.5 C23.2 25, 24.5 23.5, 24.5 21.5 C24.5 14.5, 22.5 8.5, 18 3 Z"
            fill="currentColor"
          />
          {/* Cockpit window */}
          <circle cx="18" cy="13.5" r="3" fill="#FFFFFF" />
          <circle cx="18" cy="13.5" r="1.5" fill="#7654D6" />
        </svg>
      </span>
    </button>
  );
}
