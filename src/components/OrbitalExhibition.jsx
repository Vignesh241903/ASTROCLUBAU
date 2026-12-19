"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const STAGES = [
  {
    id: "01",
    verb: "ORIENT",
    tag: "STAGE 01 · OPEN CALL",
    title: "Enter the observatory network.",
    copy: "First-year to final-year CEG students join during Open Call, connecting with faculty advisors, alumni mentors, and 12 active club domains.",
    metric: "16 CORE LEADS",
  },
  {
    id: "02",
    verb: "OBSERVE",
    tag: "STAGE 02 · OPTICS & DARK SKY",
    title: "Master telescopes and night-sky craft.",
    copy: "Hands-on Dobsonian and refractor training, visual astronomy sessions, deep-sky astrophotography stacking, and Dark-Sky Friendly Lighting advocacy.",
    metric: "200+ OBSERVERS",
  },
  {
    id: "03",
    verb: "INNOVATE",
    tag: "STAGE 03 · RESEARCH & FESTS",
    title: "Build exhibits, projects, and space careers.",
    copy: "Design Spaceweek dome exhibitions, author monthly newsletter science features, and collaborate on planetary science and instrumentation projects.",
    metric: "11+ EVENTS / YR",
  },
];

/**
 * Atlas Motion + Design 4: Technical process exhibition with exploded orbital SVG & 10vw verb
 */
export default function OrbitalExhibition() {
  const [idx, setIdx] = useState(0);
  const stage = STAGES[idx];

  return (
    <div className="relative py-10 sm:py-14 overflow-hidden bg-transparent">
      {/* Giant Atlas Motion background process verb */}
      <AnimatePresence mode="wait">
        <motion.div
          key={stage.verb}
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -24 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          aria-hidden="true"
          className="pointer-events-none select-none absolute top-1/2 -translate-y-1/2 right-6 font-display font-medium text-[18vw] sm:text-[11vw] leading-none tracking-[-0.04em] text-[#98c0ef]/[0.06]"
        >
          {stage.verb}
        </motion.div>
      </AnimatePresence>

      <div className="relative z-10 max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Left: Stage controls + Corner-marked explanation */}
          <div className="lg:col-span-5 space-y-6">
            <div className="flex items-center gap-2">
              {STAGES.map((s, i) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => setIdx(i)}
                  className={`px-3.5 py-2 font-mono text-xs uppercase border transition-colors ${
                    i === idx
                      ? "border-[#98c0ef] bg-[#10121d] text-[#d8ecf8]"
                      : "border-[#1b1e2a] text-[#81899b] hover:border-[#98c0ef]/40 hover:text-[#d8ecf8]"
                  }`}
                >
                  {s.id} · {s.verb}
                </button>
              ))}
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={stage.id}
                initial={{ opacity: 0, x: -16 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 16 }}
                transition={{ duration: 0.35 }}
                className="corner-panel p-7 sm:p-8 space-y-4"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="instrument-tag">{stage.tag}</span>
                  <span className="font-mono text-[11px] text-[#98c0ef]">
                    {stage.metric}
                  </span>
                </div>
                <h3 className="font-display font-medium text-3xl sm:text-4xl text-[#d8ecf8] leading-[1.02] tracking-[-0.03em]">
                  {stage.title}
                </h3>
                <p className="text-sm sm:text-base text-[#9da7ba] leading-relaxed">
                  {stage.copy}
                </p>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Right: Exploded Isometric Orbital SVG (Atlas Motion + Design 1 Circuit Glow) */}
          <div className="lg:col-span-7 flex items-center justify-center">
            <div className="relative w-full max-w-[360px] sm:max-w-[410px] aspect-square flex items-center justify-center">
              <svg
                viewBox="0 0 420 420"
                className="w-full h-full"
                aria-label="Exploded orbital trajectory schematic"
              >
                <defs>
                  <radialGradient id="coreGlow" cx="50%" cy="50%" r="50%">
                    <stop offset="0%" stopColor="#98c0ef" stopOpacity="0.35" />
                    <stop offset="100%" stopColor="#05060f" stopOpacity="0" />
                  </radialGradient>
                </defs>
                <circle cx="210" cy="210" r="150" fill="url(#coreGlow)" />

                {/* Rotating radar rings (Design 1 40s linear) */}
                <g className="animate-radar" style={{ transformOrigin: "210px 210px" }}>
                  <circle
                    cx="210"
                    cy="210"
                    r="172"
                    fill="none"
                    stroke="rgba(186,207,247,0.12)"
                    strokeWidth="1"
                    strokeDasharray="4 6"
                  />
                  <circle cx="210" cy="38" r="4" fill="#c2ccff" />
                </g>

                {/* Exploded orbital planes */}
                <motion.ellipse
                  cx="210"
                  cy="210"
                  rx="145"
                  ry="58"
                  fill="none"
                  stroke={idx === 0 ? "#d8ecf8" : "rgba(152,192,239,0.28)"}
                  strokeWidth={idx === 0 ? 1.8 : 1}
                  animate={{ rotate: -24 + idx * 8, scale: idx === 0 ? 1.04 : 0.98 }}
                  transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                  style={{ transformOrigin: "210px 210px" }}
                />
                <motion.ellipse
                  cx="210"
                  cy="210"
                  rx="125"
                  ry="48"
                  fill="none"
                  stroke={idx === 1 ? "#d8ecf8" : "rgba(152,192,239,0.25)"}
                  strokeWidth={idx === 1 ? 1.8 : 1}
                  animate={{ rotate: 28 - idx * 6, scale: idx === 1 ? 1.06 : 0.96 }}
                  transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                  style={{ transformOrigin: "210px 210px" }}
                />
                <motion.ellipse
                  cx="210"
                  cy="210"
                  rx="88"
                  ry="88"
                  fill="none"
                  stroke={idx === 2 ? "#c2ccff" : "rgba(186,207,247,0.18)"}
                  strokeWidth={idx === 2 ? 1.8 : 1}
                  strokeDasharray="2 5"
                  animate={{ scale: idx === 2 ? 1.08 : 0.95 }}
                  transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                  style={{ transformOrigin: "210px 210px" }}
                />

                {/* Central luminous node */}
                <circle
                  cx="210"
                  cy="210"
                  r="18"
                  fill="#090a14"
                  stroke="#d8ecf8"
                  strokeWidth="1.5"
                />
                <circle cx="210" cy="210" r="5" fill="#98c0ef" />

                {/* Crosshair targeting lines (Design 4) */}
                <line x1="210" y1="18" x2="210" y2="54" stroke="rgba(216,236,248,0.28)" strokeWidth="1" />
                <line x1="210" y1="366" x2="210" y2="402" stroke="rgba(216,236,248,0.28)" strokeWidth="1" />
                <line x1="18" y1="210" x2="54" y2="210" stroke="rgba(216,236,248,0.28)" strokeWidth="1" />
                <line x1="366" y1="210" x2="402" y2="210" stroke="rgba(216,236,248,0.28)" strokeWidth="1" />
              </svg>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
