"use client";

import { useEffect, useRef } from "react";

export default function ChessboardBackdrop() {
  const layerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = layerRef.current;
    if (!el) return;

    const coarseQuery = window.matchMedia("(hover: none), (pointer: coarse)");
    const reducedQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (coarseQuery.matches || reducedQuery.matches) return;

    let targetX = -400;
    let targetY = -400;
    let currentX = -400;
    let currentY = -400;
    let frameId: number | null = null;
    let fadeTimer: number | null = null;
    let active = false;

    const animate = () => {
      currentX += (targetX - currentX) * 0.16;
      currentY += (targetY - currentY) * 0.16;
      el.style.setProperty("--cursor-x", `${currentX.toFixed(1)}px`);
      el.style.setProperty("--cursor-y", `${currentY.toFixed(1)}px`);

      const dist = Math.hypot(targetX - currentX, targetY - currentY);
      if (active || dist > 0.6) {
        frameId = window.requestAnimationFrame(animate);
      } else {
        frameId = null;
      }
    };

    const startLoop = () => {
      if (frameId === null) {
        frameId = window.requestAnimationFrame(animate);
      }
    };

    const handlePointerMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse" && e.pointerType !== "pen") return;

      if (!active) {
        currentX = e.clientX;
        currentY = e.clientY;
        active = true;
      }

      targetX = e.clientX;
      targetY = e.clientY;
      el.classList.add("is-active");

      if (fadeTimer !== null) {
        window.clearTimeout(fadeTimer);
      }
      fadeTimer = window.setTimeout(() => {
        active = false;
        el.classList.remove("is-active");
      }, 1100);

      startLoop();
    };

    const handlePointerLeave = () => {
      active = false;
      el.classList.remove("is-active");
      if (fadeTimer !== null) {
        window.clearTimeout(fadeTimer);
        fadeTimer = null;
      }
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    document.addEventListener("pointerleave", handlePointerLeave);
    window.addEventListener("blur", handlePointerLeave);

    return () => {
      window.removeEventListener("pointermove", handlePointerMove);
      document.removeEventListener("pointerleave", handlePointerLeave);
      window.removeEventListener("blur", handlePointerLeave);
      if (frameId !== null) window.cancelAnimationFrame(frameId);
      if (fadeTimer !== null) window.clearTimeout(fadeTimer);
    };
  }, []);

  return <div ref={layerRef} className="chessboard-backdrop" aria-hidden="true" />;
}
