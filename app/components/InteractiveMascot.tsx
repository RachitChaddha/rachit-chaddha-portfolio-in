"use client";

import { useEffect, useRef, useState } from "react";

const GREETINGS = [
  "Hey there! Thanks for stopping by!",
  "Hey! Nice to meet you 👋",
  "Teddy and I love clean pipelines!",
  "Scroll down to explore my work.",
];

export default function InteractiveMascot() {
  const stageRef = useRef<HTMLDivElement>(null);
  const [greetingIndex, setGreetingIndex] = useState(0);
  const [isPopping, setIsPopping] = useState(false);
  const [isHugging, setIsHugging] = useState(false);

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;

    const coarseQuery = window.matchMedia("(hover: none), (pointer: coarse)");
    const reducedQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (coarseQuery.matches || reducedQuery.matches) return;

    let rafId: number | null = null;
    let nextX = 0;
    let nextY = 0;

    const applyMove = () => {
      stage.style.setProperty("--mx", `${(nextX * 8).toFixed(2)}px`);
      stage.style.setProperty("--my", `${(nextY * 6).toFixed(2)}px`);
      stage.style.setProperty("--pupil-x", `${(nextX * 4).toFixed(2)}px`);
      stage.style.setProperty("--pupil-y", `${(nextY * 3).toFixed(2)}px`);
      rafId = null;
    };

    const handleMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse" && e.pointerType !== "pen") return;
      const rect = stage.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const dx = (e.clientX - cx) / Math.max(rect.width, 420);
      const dy = (e.clientY - cy) / Math.max(rect.height, 420);
      nextX = Math.max(-1, Math.min(1, dx));
      nextY = Math.max(-1, Math.min(1, dy));
      if (rafId === null) {
        rafId = window.requestAnimationFrame(applyMove);
      }
    };

    const handleReset = () => {
      nextX = 0;
      nextY = 0;
      if (rafId === null) {
        rafId = window.requestAnimationFrame(applyMove);
      }
    };

    window.addEventListener("pointermove", handleMove, { passive: true });
    document.addEventListener("pointerleave", handleReset);

    return () => {
      window.removeEventListener("pointermove", handleMove);
      document.removeEventListener("pointerleave", handleReset);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, []);

  const handleClick = () => {
    setGreetingIndex((prev) => (prev + 1) % GREETINGS.length);
    setIsPopping(true);
    setIsHugging(true);
    window.setTimeout(() => setIsPopping(false), 380);
    window.setTimeout(() => setIsHugging(false), 760);
  };

  return (
    <div ref={stageRef} className="mascot-stage">
      <div
        className={`mascot-bubble ${greetingIndex > 0 ? "is-greeted" : ""} ${
          isPopping ? "is-pop" : ""
        }`}
        aria-live="polite"
      >
        <p>{GREETINGS[greetingIndex]}</p>
        <svg
          className="bubble-tail"
          viewBox="0 0 28 24"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M4 2 C6 12, 16 18, 25 22 C15 19, 10 12, 14 2"
            fill="#FFFFFF"
            stroke="#202020"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>

      <button
        type="button"
        className={`mascot-button ${isHugging ? "is-hugging" : ""}`}
        onClick={handleClick}
        aria-label="Say hello to the little mascot"
        title="Click me for a hello"
      >
        <svg
          className="mascot-svg"
          viewBox="0 0 360 410"
          role="img"
          aria-label="A cheerful yellow mascot waving and holding a teddy bear"
        >
          <defs>
            <linearGradient id="bodyYellow" x1="0" x2="1" y1="0" y2="1">
              <stop offset="0" stopColor="#FFE978" />
              <stop offset="1" stopColor="#F6BD27" />
            </linearGradient>
            <linearGradient id="overallBlue" x1="0" x2="1" y1="0" y2="1">
              <stop offset="0" stopColor="#69B9F3" />
              <stop offset="1" stopColor="#347FD0" />
            </linearGradient>
          </defs>
          <ellipse cx="180" cy="389" rx="112" ry="13" fill="#EDEAF5" />
          <g className="mascot-parallax">
            <g className="mascot-float">
              <path
                d="M111 279 Q72 296 78 346 Q81 365 100 360 L132 315"
                fill="url(#bodyYellow)"
                stroke="#25233B"
                strokeWidth="8"
                strokeLinecap="round"
              />
              <path
                d="M247 278 Q287 290 303 327 Q310 344 326 335"
                fill="url(#bodyYellow)"
                stroke="#25233B"
                strokeWidth="8"
                strokeLinecap="round"
              />
              <g className="mascot-wave">
                <path
                  d="M303 330 Q322 304 322 274"
                  fill="none"
                  stroke="#25233B"
                  strokeWidth="17"
                  strokeLinecap="round"
                />
                <path
                  d="M322 277 Q306 264 311 248 Q319 239 330 254 Q328 229 343 228 Q355 230 347 257 Q364 241 371 254 Q376 269 349 285 L338 300"
                  fill="#28263D"
                  stroke="#25233B"
                  strokeWidth="7"
                  strokeLinejoin="round"
                />
              </g>
              <path
                d="M115 117 Q116 43 184 38 Q260 33 269 111 L270 271 Q268 304 235 311 L132 310 Q100 302 101 269 Z"
                fill="url(#bodyYellow)"
                stroke="#25233B"
                strokeWidth="9"
              />
              <path
                d="M106 235 Q180 255 266 235 L267 304 Q260 337 228 340 L143 340 Q110 337 105 307 Z"
                fill="url(#overallBlue)"
                stroke="#25233B"
                strokeWidth="8"
              />
              <path
                d="M131 242 L130 283 Q130 300 149 301 L221 301 Q240 299 240 282 L240 243"
                fill="none"
                stroke="#25233B"
                strokeWidth="7"
              />
              <path
                d="M155 304 L155 333 M216 304 L216 333"
                stroke="#25233B"
                strokeWidth="6"
                strokeLinecap="round"
              />
              <rect
                x="155"
                y="263"
                width="65"
                height="39"
                rx="9"
                fill="#8CCBF7"
                stroke="#25233B"
                strokeWidth="5"
              />
              <path
                d="M145 338 L139 371 Q137 382 153 383 L179 383 Q190 380 184 368 L180 338 M215 338 L211 369 Q209 382 225 383 L251 383 Q263 379 254 366 L246 337"
                fill="#343248"
                stroke="#25233B"
                strokeWidth="7"
                strokeLinejoin="round"
              />
              <g className="mascot-eye">
                <ellipse
                  cx="151"
                  cy="151"
                  rx="38"
                  ry="43"
                  fill="#FFFDF6"
                  stroke="#77798A"
                  strokeWidth="8"
                />
                <g className="mascot-pupil">
                  <ellipse cx="151" cy="154" rx="18" ry="22" fill="#9CCB58" />
                  <ellipse cx="151" cy="155" rx="9" ry="12" fill="#342D2B" />
                  <circle cx="145" cy="146" r="6" fill="white" />
                </g>
              </g>
              <g className="mascot-eye">
                <ellipse
                  cx="226"
                  cy="151"
                  rx="38"
                  ry="43"
                  fill="#FFFDF6"
                  stroke="#77798A"
                  strokeWidth="8"
                />
                <g className="mascot-pupil">
                  <ellipse cx="226" cy="154" rx="18" ry="22" fill="#B77C4B" />
                  <ellipse cx="226" cy="155" rx="9" ry="12" fill="#342D2B" />
                  <circle cx="220" cy="146" r="6" fill="white" />
                </g>
              </g>
              <path
                d="M169 202 Q189 218 211 200"
                fill="none"
                stroke="#25233B"
                strokeWidth="8"
                strokeLinecap="round"
              />
              <path
                d="M173 202 Q190 210 207 202"
                fill="none"
                stroke="#FFF"
                strokeWidth="4"
                strokeLinecap="round"
              />
              <path
                d="M111 246 L139 266 M264 245 L239 266"
                stroke="#25233B"
                strokeWidth="8"
                strokeLinecap="round"
              />
              <g className="mascot-teddy">
                <circle cx="92" cy="298" r="14" fill="#9B623E" />
                <circle cx="128" cy="298" r="14" fill="#9B623E" />
                <ellipse
                  cx="110"
                  cy="325"
                  rx="27"
                  ry="31"
                  fill="#B8794D"
                  stroke="#70452F"
                  strokeWidth="4"
                />
                <circle
                  cx="110"
                  cy="307"
                  r="23"
                  fill="#C98B5C"
                  stroke="#70452F"
                  strokeWidth="4"
                />
                <ellipse cx="110" cy="315" rx="12" ry="9" fill="#EBC39A" />
                <circle cx="102" cy="306" r="3" fill="#302A2B" />
                <circle cx="118" cy="306" r="3" fill="#302A2B" />
                <ellipse cx="110" cy="313" rx="4" ry="3" fill="#302A2B" />
                <path
                  d="M92 342 Q76 358 87 366 Q99 371 108 350 M128 342 Q145 358 134 367 Q122 371 112 350"
                  fill="#B8794D"
                  stroke="#70452F"
                  strokeWidth="4"
                  strokeLinecap="round"
                />
              </g>
              <path
                d="M177 63 Q190 51 204 62"
                fill="none"
                stroke="#FFF3B1"
                strokeWidth="7"
                strokeLinecap="round"
              />
            </g>
          </g>
          <path
            d="M44 84 l7 -17 l7 17 l17 7 l-17 7 l-7 17 l-7 -17 l-17 -7z"
            fill="#F3C943"
            opacity=".85"
          />
          <path
            d="M300 103 l5 -12 l5 12 l12 5 l-12 5 l-5 12 l-5 -12 l-12 -5z"
            fill="#F3C943"
            opacity=".75"
          />
        </svg>
      </button>

      <p className="mascot-hint">click me for a hello</p>
    </div>
  );
}
