"use client";
import { useEffect, useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

/**
 * Movement-Rich Interactive Cosmic Backdrop
 * Combines:
 * 1. Morphing deep-space nebula clouds (scroll + ambient drift)
 * 2. Rotating conic observatory radar sweep & astrolabe rings
 * 3. 60fps HTML5 Canvas: 3-depth drifting starfield, diffraction-spiked beacon stars,
 *    interactive cursor constellation filaments, frequent shooting stars, and orbital arcs.
 */
export default function CosmicBackdrop() {
  const canvasRef = useRef(null);
  const { scrollYProgress } = useScroll();
  const nebulaY1 = useTransform(scrollYProgress, [0, 1], [0, -140]);
  const nebulaY2 = useTransform(scrollYProgress, [0, 1], [0, 160]);
  const ringRotate = useTransform(scrollYProgress, [0, 1], [0, 90]);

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

    const palette = ["#d8ecf8", "#98c0ef", "#c2ccff", "#c7d3ea", "#ffffff"];
    const isMobile = width < 768;
    const starCount = isMobile ? 95 : 175;

    const stars = Array.from({ length: starCount }, (_, idx) => {
      const layer = idx % 3; // 0 = far, 1 = mid, 2 = near beacon
      return {
        x: Math.random() * width,
        y: Math.random() * height,
        r:
          layer === 2
            ? Math.random() * 1.6 + 1.1
            : layer === 1
            ? Math.random() * 1.1 + 0.55
            : Math.random() * 0.75 + 0.25,
        depth: layer === 2 ? 1.1 : layer === 1 ? 0.6 : 0.25,
        vx: (layer === 2 ? -0.18 : layer === 1 ? -0.09 : -0.035) * (0.7 + Math.random() * 0.6),
        vy: (layer === 2 ? 0.08 : layer === 1 ? 0.04 : 0.015) * (0.7 + Math.random() * 0.6),
        baseAlpha: layer === 2 ? 0.72 : layer === 1 ? 0.45 : 0.24,
        phase: Math.random() * Math.PI * 2,
        twinkleSpeed: Math.random() * 0.025 + 0.008,
        beacon: layer === 2 && idx % 6 === 0,
        color: palette[idx % palette.length],
      };
    });

    // Floating cosmic dust particles for richer motion
    const dustCount = isMobile ? 20 : 42;
    const dust = Array.from({ length: dustCount }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: Math.random() * 2.2 + 0.8,
      vx: (Math.random() - 0.5) * 0.28,
      vy: -(Math.random() * 0.24 + 0.08),
      alpha: Math.random() * 0.18 + 0.05,
    }));

    // Active meteors array (allows multiple overlapping shooting stars)
    const meteors = [];
    let nextMeteorAt = performance.now() + 1200;

    // Smooth mouse + scroll parallax state
    const pointer = {
      x: -9999,
      y: -9999,
      active: false,
      tx: 0,
      ty: 0,
      cx: 0,
      cy: 0,
    };
    let lastScrollY = window.scrollY;
    let scrollBoost = 0;

    const onMove = (e) => {
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      pointer.active = true;
      pointer.tx = (e.clientX / width - 0.5) * 34;
      pointer.ty = (e.clientY / height - 0.5) * 26;
    };

    const onLeave = () => {
      pointer.active = false;
    };

    const onScroll = () => {
      const dy = window.scrollY - lastScrollY;
      lastScrollY = window.scrollY;
      scrollBoost = Math.max(-18, Math.min(18, scrollBoost + dy * 0.06));
    };

    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("mousemove", onMove, { passive: true });
    document.addEventListener("mouseleave", onLeave);
    window.addEventListener("scroll", onScroll, { passive: true });

    const spawnMeteor = () => {
      const fromTop = Math.random() > 0.35;
      const startX = fromTop
        ? Math.random() * width * 0.85 + width * 0.05
        : width * (0.75 + Math.random() * 0.25);
      const startY = fromTop ? Math.random() * height * 0.25 : Math.random() * height * 0.45;
      const speed = 9 + Math.random() * 6;
      const angle = (Math.PI * (145 + Math.random() * 20)) / 180; // sweeping top-right to bottom-left
      meteors.push({
        x: startX,
        y: startY,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        length: 75 + Math.random() * 90,
        life: 0,
        maxLife: 28 + Math.floor(Math.random() * 18),
      });
    };

    let t = 0;
    const render = (now) => {
      if (document.hidden) {
        rafId = requestAnimationFrame(render);
        return;
      }

      t += 0.005;
      ctx.clearRect(0, 0, width, height);

      pointer.cx += (pointer.tx - pointer.cx) * 0.045;
      pointer.cy += (pointer.ty - pointer.cy) * 0.045;
      scrollBoost *= 0.92;

      // 1. Subtle rotating orbital astrolabe arcs
      ctx.save();
      ctx.translate(width * 0.5 - pointer.cx * 0.25, height * 0.5 - pointer.cy * 0.25);
      ctx.strokeStyle = "rgba(152, 192, 239, 0.045)";
      ctx.lineWidth = 1;
      const maxR = Math.max(width, height) * 0.62;
      for (let i = 0; i < 3; i++) {
        ctx.save();
        ctx.rotate(t * (i % 2 === 0 ? 0.14 : -0.1) + i * 0.9);
        ctx.setLineDash(i === 1 ? [6, 14] : [2, 18]);
        ctx.beginPath();
        ctx.ellipse(0, 0, maxR * (0.48 + i * 0.22), maxR * (0.28 + i * 0.15), 0.35 * i, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      }
      ctx.restore();

      // 2. Drifting luminous dust motes
      for (const d of dust) {
        d.x = (d.x + d.vx + width) % width;
        d.y = (d.y + d.vy - scrollBoost * 0.15 + height) % height;
        ctx.fillStyle = `rgba(194, 204, 255, ${d.alpha})`;
        ctx.beginPath();
        ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
        ctx.fill();
      }

      // 3. Three-depth parallax starfield + compute screen positions
      const nearStars = [];
      for (const s of stars) {
        s.phase += s.twinkleSpeed;
        s.x = (s.x + s.vx + width) % width;
        s.y = (s.y + s.vy - scrollBoost * 0.22 * s.depth + height) % height;

        const sx = (s.x - pointer.cx * s.depth + width) % width;
        const sy = (s.y - pointer.cy * s.depth + height) % height;
        const alpha = Math.max(0.08, Math.min(0.95, s.baseAlpha + Math.sin(s.phase) * 0.28));

        ctx.globalAlpha = alpha;
        ctx.fillStyle = s.color;
        ctx.beginPath();
        ctx.arc(sx, sy, s.r, 0, Math.PI * 2);
        ctx.fill();

        // Optical diffraction spikes on bright beacon stars
        if (s.beacon) {
          const spike = s.r * 5.2 + Math.sin(s.phase) * 2.2;
          ctx.strokeStyle = `rgba(216, 236, 248, ${alpha * 0.5})`;
          ctx.lineWidth = 0.7;
          ctx.beginPath();
          ctx.moveTo(sx - spike, sy);
          ctx.lineTo(sx + spike, sy);
          ctx.moveTo(sx, sy - spike);
          ctx.lineTo(sx, sy + spike);
          ctx.stroke();
        }

        if (s.depth >= 0.6) {
          nearStars.push({ x: sx, y: sy, alpha });
        }
      }
      ctx.globalAlpha = 1;

      // 4. Subtle star-to-star constellation filaments
      const linkDist = isMobile ? 85 : 115;
      const linkDistSq = linkDist * linkDist;
      ctx.lineWidth = 0.6;
      for (let i = 0; i < nearStars.length; i++) {
        const a = nearStars[i];
        for (let j = i + 1; j < nearStars.length; j++) {
          const b = nearStars[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const d2 = dx * dx + dy * dy;
          if (d2 < linkDistSq) {
            const strength = (1 - Math.sqrt(d2) / linkDist) * 0.14;
            ctx.strokeStyle = `rgba(152, 192, 239, ${strength})`;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }
      }

      // 5. Interactive cursor star-map filaments + subtle optical glow
      if (pointer.active) {
        const cursorRadius = 175;
        const cursorRadiusSq = cursorRadius * cursorRadius;
        for (const st of nearStars) {
          const dx = st.x - pointer.x;
          const dy = st.y - pointer.y;
          const d2 = dx * dx + dy * dy;
          if (d2 < cursorRadiusSq) {
            const strength = (1 - Math.sqrt(d2) / cursorRadius) * 0.34;
            ctx.strokeStyle = `rgba(216, 236, 248, ${strength})`;
            ctx.lineWidth = 0.85;
            ctx.beginPath();
            ctx.moveTo(pointer.x, pointer.y);
            ctx.lineTo(st.x, st.y);
            ctx.stroke();
          }
        }
      }

      // 6. Frequent shooting stars / meteors
      if (now > nextMeteorAt && meteors.length < 3) {
        spawnMeteor();
        nextMeteorAt = now + 1800 + Math.random() * 2600;
      }

      for (let i = meteors.length - 1; i >= 0; i--) {
        const m = meteors[i];
        m.x += m.vx;
        m.y += m.vy;
        m.life += 1;

        const progress = m.life / m.maxLife;
        const alpha = Math.sin(progress * Math.PI) * 0.85;
        const mag = Math.hypot(m.vx, m.vy) || 1;
        const tailX = m.x - (m.vx / mag) * m.length;
        const tailY = m.y - (m.vy / mag) * m.length;

        const grad = ctx.createLinearGradient(m.x, m.y, tailX, tailY);
        grad.addColorStop(0, `rgba(216, 236, 248, ${alpha})`);
        grad.addColorStop(0.3, `rgba(152, 192, 239, ${alpha * 0.55})`);
        grad.addColorStop(1, "rgba(152, 192, 239, 0)");

        ctx.strokeStyle = grad;
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(m.x, m.y);
        ctx.lineTo(tailX, tailY);
        ctx.stroke();

        // Bright meteor head
        ctx.fillStyle = `rgba(255, 255, 255, ${alpha})`;
        ctx.beginPath();
        ctx.arc(m.x, m.y, 1.5, 0, Math.PI * 2);
        ctx.fill();

        if (m.life >= m.maxLife) {
          meteors.splice(i, 1);
        }
      }

      rafId = requestAnimationFrame(render);
    };

    rafId = requestAnimationFrame(render);
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseleave", onLeave);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 z-0 pointer-events-none overflow-hidden bg-[#05060f]"
    >
      {/* Layer 1: Morphing Deep-Space Nebula Aurora Clouds */}
      <motion.div
        style={{ y: nebulaY1 }}
        className="absolute -top-[18%] -left-[10%] w-[70vw] max-w-[980px] h-[65vh] rounded-full blur-[120px] animate-nebula-a"
      >
        <div
          className="w-full h-full rounded-full"
          style={{
            background:
              "radial-gradient(circle at 40% 40%, rgba(152,192,239,0.22) 0%, rgba(56,98,175,0.12) 45%, transparent 72%)",
          }}
        />
      </motion.div>

      <motion.div
        style={{ y: nebulaY2 }}
        className="absolute top-[28%] -right-[14%] w-[68vw] max-w-[960px] h-[68vh] rounded-full blur-[130px] animate-nebula-b"
      >
        <div
          className="w-full h-full rounded-full"
          style={{
            background:
              "radial-gradient(circle at 60% 50%, rgba(194,204,255,0.18) 0%, rgba(88,118,215,0.1) 42%, transparent 72%)",
          }}
        />
      </motion.div>

      <div
        className="absolute -bottom-[22%] left-[18%] w-[64vw] max-w-[900px] h-[55vh] rounded-full blur-[120px] animate-nebula-c"
        style={{
          background:
            "radial-gradient(circle at 50% 50%, rgba(132,182,240,0.16) 0%, rgba(30,52,112,0.09) 50%, transparent 75%)",
        }}
      />

      {/* Layer 2: Slow Rotating Conic Observatory Beam */}
      <div className="absolute inset-0 flex items-center justify-center opacity-35">
        <div
          className="w-[150vmax] h-[150vmax] animate-radar"
          style={{
            background:
              "conic-gradient(from 0deg at 50% 50%, transparent 0deg, rgba(152,192,239,0.07) 26deg, transparent 58deg, transparent 180deg, rgba(194,204,255,0.05) 208deg, transparent 240deg)",
          }}
        />
      </div>

      {/* Layer 3: Scroll-Driven Celestial Compass Ring */}
      <motion.div
        style={{ rotate: ringRotate }}
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[115vmin] h-[115vmin] rounded-full border border-dashed border-[#98c0ef]/[0.06]"
      />

      {/* Layer 4: 60fps Interactive Starfield, Constellations & Shooting Stars Canvas */}
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />

      {/* Subtle Vignette to keep edges cinematic and foreground typography crisp */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse at 50% 45%, transparent 45%, rgba(5, 6, 15, 0.72) 100%)",
        }}
      />
    </div>
  );
}
