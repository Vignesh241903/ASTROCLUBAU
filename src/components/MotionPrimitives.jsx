"use client";
import { useEffect, useRef, useState } from "react";
import {
  animate,
  motion,
  useInView,
  useMotionValue,
  useScroll,
  useSpring,
} from "framer-motion";

const EASE_OUT_EXPO = [0.22, 1, 0.36, 1];

/**
 * Ambient Celestial Starfield Canvas
 * Lightweight GPU-friendly twinkling starfield with subtle mouse parallax and rare meteor streaks.
 */
export function StarfieldCanvas() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let rafId = 0;
    let width = window.innerWidth;
    let height = window.innerHeight;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const palette = ["#d8ecf8", "#98c0ef", "#c2ccff", "#c7d3ea"];
    const starCount = width < 640 ? 48 : 88;
    const stars = Array.from({ length: starCount }, (_, idx) => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: Math.random() * 1.3 + 0.35,
      depth: Math.random() * 0.8 + 0.2,
      baseAlpha: Math.random() * 0.45 + 0.15,
      phase: Math.random() * Math.PI * 2,
      speed: Math.random() * 0.012 + 0.004,
      color: palette[idx % palette.length],
    }));

    let meteor = null;
    let nextMeteorAt = performance.now() + 4500 + Math.random() * 5000;

    let targetX = 0;
    let targetY = 0;
    let curX = 0;
    let curY = 0;

    const onMove = (e) => {
      targetX = (e.clientX / width - 0.5) * 18;
      targetY = (e.clientY / height - 0.5) * 14;
    };

    window.addEventListener("resize", resize);
    window.addEventListener("mousemove", onMove, { passive: true });

    const render = (now) => {
      ctx.clearRect(0, 0, width, height);
      curX += (targetX - curX) * 0.04;
      curY += (targetY - curY) * 0.04;

      for (const s of stars) {
        s.phase += s.speed;
        const alpha = s.baseAlpha + Math.sin(s.phase) * 0.22;
        const sx = (s.x - curX * s.depth + width) % width;
        const sy = (s.y - curY * s.depth + height) % height;

        ctx.globalAlpha = Math.max(0.06, Math.min(0.85, alpha));
        ctx.fillStyle = s.color;
        ctx.beginPath();
        ctx.arc(sx, sy, s.r, 0, Math.PI * 2);
        ctx.fill();
      }

      // Rare faint shooting star
      if (!meteor && now > nextMeteorAt) {
        meteor = {
          x: Math.random() * width * 0.7 + width * 0.15,
          y: Math.random() * height * 0.35,
          vx: 7.5 + Math.random() * 3.5,
          vy: 3.2 + Math.random() * 2,
          life: 0,
          maxLife: 34,
        };
      }

      if (meteor) {
        meteor.x += meteor.vx;
        meteor.y += meteor.vy;
        meteor.life += 1;
        const progress = meteor.life / meteor.maxLife;
        const alpha = Math.sin(progress * Math.PI) * 0.55;

        const grad = ctx.createLinearGradient(
          meteor.x,
          meteor.y,
          meteor.x - meteor.vx * 8,
          meteor.y - meteor.vy * 8
        );
        grad.addColorStop(0, `rgba(216, 236, 248, ${alpha})`);
        grad.addColorStop(1, "rgba(152, 192, 239, 0)");

        ctx.globalAlpha = 1;
        ctx.strokeStyle = grad;
        ctx.lineWidth = 1.25;
        ctx.beginPath();
        ctx.moveTo(meteor.x, meteor.y);
        ctx.lineTo(meteor.x - meteor.vx * 8, meteor.y - meteor.vy * 8);
        ctx.stroke();

        if (meteor.life >= meteor.maxLife) {
          meteor = null;
          nextMeteorAt = now + 7000 + Math.random() * 6500;
        }
      }

      ctx.globalAlpha = 1;
      rafId = requestAnimationFrame(render);
    };

    rafId = requestAnimationFrame(render);
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", onMove);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 z-0 pointer-events-none opacity-80"
    />
  );
}

/**
 * Atlas Motion: Far-right persistent vertical scroll progress rail with luminous tip
 */
export function ScrollProgressRail() {
  const { scrollYProgress } = useScroll();
  const scaleY = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <div
      aria-hidden="true"
      className="fixed right-0 top-0 bottom-0 w-[3px] z-50 pointer-events-none bg-[#1b1e2a]/50 hidden sm:block"
    >
      <motion.div
        style={{ scaleY, transformOrigin: "top" }}
        className="w-full h-full bg-gradient-to-b from-[#d8ecf8] via-[#98c0ef] to-[#c2ccff] shadow-[0_0_12px_rgba(152,192,239,0.65)]"
      />
    </div>
  );
}

/**
 * Atlas Motion + Design 1: Paired faint drafting hairlines & registration dots
 */
export function DraftingOverlay() {
  return (
    <motion.div
      aria-hidden="true"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1.2, ease: "easeOut" }}
      className="fixed inset-0 z-0 pointer-events-none overflow-hidden"
    >
      <div className="max-w-[1440px] mx-auto h-full relative">
        <div className="absolute left-7 top-0 bottom-0 w-px bg-[#bad6f7]/[0.05]" />
        <div className="absolute left-[37px] top-0 bottom-0 w-px bg-[#bad6f7]/[0.03]" />
        <div className="absolute right-7 top-0 bottom-0 w-px bg-[#bad6f7]/[0.05]" />
        <div className="absolute right-[37px] top-0 bottom-0 w-px bg-[#bad6f7]/[0.03]" />
        <div className="hidden lg:block absolute left-1/2 top-0 bottom-0 w-px bg-[#bad6f7]/[0.035]" />
      </div>
    </motion.div>
  );
}

/**
 * Smooth Route-Level Fade & Rise Transition
 */
export function PageTransition({ routeKey, children }) {
  return (
    <motion.div
      key={routeKey}
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, ease: EASE_OUT_EXPO }}
    >
      {children}
    </motion.div>
  );
}

/**
 * Atlas Motion: Flipping hover label (0.2s vertical roll)
 */
export function FlipLabel({ children, className = "" }) {
  return (
    <span className={`relative inline-flex overflow-hidden leading-none ${className}`}>
      <span className="inline-block transition-transform duration-200 ease-in-out group-hover:-translate-y-full">
        {children}
      </span>
      <span
        aria-hidden="true"
        className="absolute inset-0 inline-block translate-y-full transition-transform duration-200 ease-in-out group-hover:translate-y-0 text-[#d8ecf8]"
      >
        {children}
      </span>
    </span>
  );
}

/**
 * Design 1: Ruled eyebrow with viewport-animated flanking hairlines
 */
export function RuledEyebrow({ children, align = "center" }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, amount: 0.6 }}
      transition={{ duration: 0.55, ease: EASE_OUT_EXPO }}
      className={`flex items-center gap-4 text-xs font-mono uppercase tracking-[0.14em] text-[#98c0ef] ${
        align === "center" ? "justify-center" : "justify-start"
      }`}
    >
      <motion.span
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true, amount: 0.6 }}
        transition={{ duration: 0.7, ease: EASE_OUT_EXPO }}
        style={{ transformOrigin: "right" }}
        className="h-px w-10 bg-gradient-to-r from-transparent to-[#98c0ef]/60"
      />
      <span>{children}</span>
      <motion.span
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true, amount: 0.6 }}
        transition={{ duration: 0.7, ease: EASE_OUT_EXPO }}
        style={{ transformOrigin: "left" }}
        className="h-px w-10 bg-gradient-to-l from-transparent to-[#98c0ef]/60"
      />
    </motion.div>
  );
}

/**
 * Design 4: Calm editorial & optical focus-in Reveal
 * Supports directional offsets (up, down, left, right, none), optional optical blur, and scale.
 */
export function Reveal({
  children,
  delay = 0,
  duration = 0.72,
  y = 24,
  direction = "up",
  blur = false,
  scale = 1,
  className = "",
}) {
  const offset =
    direction === "up"
      ? { x: 0, y }
      : direction === "down"
      ? { x: 0, y: -y }
      : direction === "left"
      ? { x: y, y: 0 }
      : direction === "right"
      ? { x: -y, y: 0 }
      : { x: 0, y: 0 };

  return (
    <motion.div
      initial={{
        opacity: 0,
        x: offset.x,
        y: offset.y,
        scale,
        filter: blur ? "blur(6px)" : "blur(0px)",
      }}
      whileInView={{
        opacity: 1,
        x: 0,
        y: 0,
        scale: 1,
        filter: "blur(0px)",
      }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration, delay, ease: EASE_OUT_EXPO }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/**
 * Design 3 / Atlas Motion: Masked editorial text slide-up
 */
export function TextMaskReveal({
  children,
  delay = 0,
  immediate = false,
  className = "",
}) {
  const containerRef = useRef(null);
  const inView = useInView(containerRef, { once: true, amount: 0.05 });
  const shouldShow = immediate || inView;

  return (
    <div ref={containerRef} className={`overflow-hidden py-1 ${className}`}>
      <motion.div
        initial={{ y: "48%", opacity: 0, filter: "blur(6px)" }}
        animate={
          shouldShow
            ? { y: "0%", opacity: 1, filter: "blur(0px)" }
            : { y: "48%", opacity: 0, filter: "blur(6px)" }
        }
        transition={{ duration: 0.78, delay, ease: EASE_OUT_EXPO }}
      >
        {children}
      </motion.div>
    </div>
  );
}

/**
 * Full-width Editorial Page Header with right-hand telemetry card (zero dead space)
 */
export function PageHeader({
  tag,
  title,
  accent,
  titleSuffix = "",
  description,
  statLabel,
  statValue,
  statMeta,
  children,
}) {
  return (
    <section className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-12 pb-6">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
        <div className="lg:col-span-8">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: EASE_OUT_EXPO }}
            className="instrument-tag inline-flex items-center gap-2 mb-5"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-[#98c0ef] animate-pulse" />
            <span>{tag}</span>
          </motion.span>

          <TextMaskReveal immediate delay={0.06}>
            <h1 className="font-display font-medium text-5xl sm:text-7xl lg:text-[80px] leading-[0.96] tracking-[-0.04em] lumen-heading">
              {title}{" "}
              {accent && (
                <span className="font-serif italic font-normal text-[#d8ecf8]">
                  {accent}
                </span>
              )}
              {titleSuffix}
            </h1>
          </TextMaskReveal>

          {description && (
            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.16, ease: EASE_OUT_EXPO }}
              className="mt-5 text-base sm:text-lg text-[#c7d3ea]/85 max-w-2xl leading-relaxed"
            >
              {description}
            </motion.p>
          )}
        </div>

        {statValue && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.18, ease: EASE_OUT_EXPO }}
            className="lg:col-span-4"
          >
            <div className="corner-panel lumen-glass rounded-[20px] p-6 flex items-center justify-between gap-4">
              <div>
                <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#98c0ef]">
                  {statLabel}
                </div>
                <div className="mt-1.5 font-display font-light text-4xl sm:text-5xl text-[#d8ecf8] leading-none">
                  {statValue}
                </div>
                {statMeta && (
                  <div className="mt-2 font-mono text-[11px] uppercase text-[#81899b]">
                    {statMeta}
                  </div>
                )}
              </div>
              <div className="relative w-14 h-14 shrink-0 flex items-center justify-center">
                <div className="absolute inset-0 rounded-full border border-dashed border-[#98c0ef]/40 animate-radar" />
                <div className="w-7 h-7 rounded-full border border-[#d8ecf8]/40 flex items-center justify-center">
                  <span className="w-2 h-2 rounded-full bg-[#98c0ef] animate-pulse" />
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </div>

      {children && <div className="mt-8">{children}</div>}
    </section>
  );
}

/**
 * Coordinated Stagger Container + Child Item
 */
export function StaggerGroup({ children, stagger = 0.075, delay = 0, className = "" }) {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.1 }}
      variants={{
        hidden: {},
        visible: {
          transition: {
            staggerChildren: stagger,
            delayChildren: delay,
          },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function StaggerItem({ children, className = "", blur = false }) {
  return (
    <motion.div
      variants={{
        hidden: {
          opacity: 0,
          y: 20,
          filter: blur ? "blur(5px)" : "blur(0px)",
        },
        visible: {
          opacity: 1,
          y: 0,
          filter: "blur(0px)",
          transition: { duration: 0.65, ease: EASE_OUT_EXPO },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/**
 * Scroll-Triggered Telemetry Count-Up Numeral
 */
export function CountUpMetric({ value, className = "" }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });

  const match = String(value).match(/^(\d+)(.*)$/);
  const target = match ? parseInt(match[1], 10) : null;
  const suffix = match ? match[2] : "";

  const [display, setDisplay] = useState(target !== null ? 0 : value);

  useEffect(() => {
    if (!inView || target === null) return;
    const startVal = target > 1900 ? target - 28 : 0;
    const controls = animate(startVal, target, {
      duration: 1.35,
      ease: EASE_OUT_EXPO,
      onUpdate: (latest) => setDisplay(Math.round(latest)),
    });
    return () => controls.stop();
  }, [inView, target]);

  return (
    <span ref={ref} className={className}>
      {target !== null ? `${display}${suffix}` : value}
    </span>
  );
}

/**
 * Design 1 Interactive Mouse-Tracking Luminous Spotlight Card
 */
export function SpotlightCard({ children, className = "", lift = true }) {
  const cardRef = useRef(null);
  const [spot, setSpot] = useState({ x: 0, y: 0, active: false });

  const handleMouseMove = (e) => {
    const rect = cardRef.current?.getBoundingClientRect();
    if (!rect) return;
    setSpot({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
      active: true,
    });
  };

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setSpot((s) => ({ ...s, active: false }))}
      whileHover={lift ? { y: -3 } : undefined}
      transition={{ duration: 0.35, ease: EASE_OUT_EXPO }}
      className={`relative overflow-hidden ${className}`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 transition-opacity duration-500"
        style={{
          opacity: spot.active ? 1 : 0,
          background: `radial-gradient(340px circle at ${spot.x}px ${spot.y}px, rgba(152, 192, 239, 0.14), rgba(194, 204, 255, 0.04) 40%, transparent 70%)`,
        }}
      />
      <div className="relative z-10 h-full">{children}</div>
    </motion.div>
  );
}

/**
 * Subtle Magnetic Hover Wrapper for Hero CTAs
 */
export function MagneticButton({ children, strength = 0.22, className = "" }) {
  const ref = useRef(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 260, damping: 20, mass: 0.4 });
  const sy = useSpring(y, { stiffness: 260, damping: 20, mass: 0.4 });

  const handleMove = (e) => {
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    const dx = e.clientX - (rect.left + rect.width / 2);
    const dy = e.clientY - (rect.top + rect.height / 2);
    x.set(dx * strength);
    y.set(dy * strength);
  };

  const reset = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={ref}
      style={{ x: sx, y: sy }}
      onMouseMove={handleMove}
      onMouseLeave={reset}
      className={`inline-block ${className}`}
    >
      {children}
    </motion.div>
  );
}

/**
 * Design 3: Minimal hand-only SVG clock sculpture (no dial, no numerals)
 */
export function MinimalClock({ label, offsetMinutes }) {
  const [angles, setAngles] = useState({ hour: 30, minute: 180 });

  useEffect(() => {
    const update = () => {
      const now = new Date();
      const utcMs = now.getTime() + now.getTimezoneOffset() * 60000;
      const target = new Date(utcMs + offsetMinutes * 60000);
      const h = target.getHours() % 12;
      const m = target.getMinutes();
      setAngles({
        hour: h * 30 + m * 0.5,
        minute: m * 6,
      });
    };
    update();
    const id = setInterval(update, 30000);
    return () => clearInterval(id);
  }, [offsetMinutes]);

  return (
    <div className="flex flex-col items-start gap-3">
      <svg width="44" height="44" viewBox="0 0 48 48" aria-label={`${label} clock`}>
        <line
          x1="24"
          y1="24"
          x2="24"
          y2="11"
          stroke="#d8ecf8"
          strokeWidth="2.5"
          strokeLinecap="round"
          transform={`rotate(${angles.hour} 24 24)`}
          className="transition-transform duration-700 ease-out"
        />
        <line
          x1="24"
          y1="24"
          x2="24"
          y2="6"
          stroke="#98c0ef"
          strokeWidth="1.5"
          strokeLinecap="round"
          transform={`rotate(${angles.minute} 24 24)`}
          className="transition-transform duration-700 ease-out"
        />
        <circle cx="24" cy="24" r="2" fill="#c2ccff" />
      </svg>
      <div>
        <div className="font-display font-light text-2xl text-[#d8ecf8] tracking-[-0.02em]">
          {label}
        </div>
        <div className="mt-1.5 h-px w-24 bg-[#1b1e2a]" />
      </div>
    </div>
  );
}
