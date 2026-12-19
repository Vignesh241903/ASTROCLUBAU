"use client";
import { useRef } from "react";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowDown, ArrowRight, ArrowUpRight, Sparkles } from "lucide-react";
import ApodSection from "@/components/ApodSection";
import FannedEventDeck from "@/components/FannedEventDeck";
import OrbitalExhibition from "@/components/OrbitalExhibition";
import {
  CountUpMetric,
  MagneticButton,
  Reveal,
  RuledEyebrow,
  SpotlightCard,
  TextMaskReveal,
} from "@/components/MotionPrimitives";
import { EVENTS } from "@/data/events";
import { TEAM_MEMBERS } from "@/data/team";
import { NEWSLETTERS } from "@/data/newsletters";
import { SITE_INFO } from "@/data/site";

const EASE = [0.22, 1, 0.36, 1];

export default function HomePage() {
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  const moonY = useTransform(scrollYProgress, [0, 1], [0, 85]);
  const moonScale = useTransform(scrollYProgress, [0, 1], [1, 1.12]);
  const reticleRotate = useTransform(scrollYProgress, [0, 1], [0, 20]);
  const reticleCounter = useTransform(scrollYProgress, [0, 1], [0, -14]);

  return (
    <div className="bg-transparent">
      {/* 1. SUSPENDED SPECIMEN OPENING — Tight, bold, zero dead space */}
      <section
        ref={heroRef}
        className="relative min-h-[84vh] pt-24 pb-12 flex flex-col justify-between overflow-hidden"
      >
        {/* Ambient Conic Blue Spotlight */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-20 left-1/2 -translate-x-1/2 w-[960px] h-[540px] rounded-full blur-[95px] animate-spotlight"
          style={{
            background:
              "radial-gradient(ellipse at center, rgba(152,192,239,0.24) 0%, rgba(194,204,255,0.09) 40%, transparent 72%)",
          }}
        />

        {/* Suspended Lunar Specimen + Targeting Squares */}
        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, ease: EASE }}
          style={{ y: moonY, scale: moonScale }}
          className="pointer-events-none absolute right-[-6%] sm:right-[2%] lg:right-[6%] top-[12%] w-[340px] sm:w-[490px] lg:w-[620px] aspect-square z-0"
        >
          <div className="relative w-full h-full flex items-center justify-center animate-float-slow">
            <img
              src="/images/full-moon.jpg"
              alt="Suspended lunar specimen"
              className="w-[82%] h-[82%] rounded-full object-cover opacity-80 shadow-[0_0_130px_rgba(152,192,239,0.25)]"
            />
            <motion.div
              style={{ rotate: reticleRotate }}
              className="absolute w-[44%] h-[44%] border border-[#d8ecf8]/25"
            />
            <motion.div
              style={{ rotate: reticleCounter }}
              className="absolute w-[54%] h-[54%] translate-x-5 -translate-y-4 border border-[#98c0ef]/22"
            />
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.65, ease: EASE }}
              className="absolute bottom-[15%] right-[10%] bg-[#090a14]/90 border border-[#1b1e2a] rounded-[4px] px-3 py-1.5 font-mono text-[11px] text-[#d8ecf8] backdrop-blur-md inline-flex items-center gap-2"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-[#98c0ef] animate-pulse" />
              <span>{SITE_INFO.coordinates} · LUNAR OBS</span>
            </motion.div>
          </div>
        </motion.div>

        {/* Foreground Content */}
        <div className="relative z-10 max-w-[1440px] mx-auto w-full px-6 sm:px-10 lg:px-12 my-auto py-8">
          <div className="max-w-4xl">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.06, ease: EASE }}
              className="flex flex-wrap items-center gap-3 mb-6"
            >
              <span className="instrument-tag inline-flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#98c0ef] animate-pulse" />
                ASTROCLUB AU · CEG ANNA UNIVERSITY
              </span>
              <span className="font-mono text-xs uppercase tracking-[0.14em] text-[#98c0ef]/80">
                EST. 2018 · CHENNAI
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 24, filter: "blur(6px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              transition={{ duration: 0.9, delay: 0.14, ease: EASE }}
              className="font-display font-medium text-5xl sm:text-7xl lg:text-[86px] leading-[0.94] tracking-[-0.045em] lumen-heading"
            >
              Observational astronomy,{" "}
              <span className="font-serif italic font-normal text-[#d8ecf8]">
                measured
              </span>{" "}
              under Chennai skies.
            </motion.h1>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.3, ease: EASE }}
              className="mt-9 flex flex-wrap items-center gap-4"
            >
              <MagneticButton>
                <Link
                  href="/events"
                  className="group h-[58px] pl-5 pr-3.5 rounded-[8px] border border-[#d8ecf8]/30 bg-[#090a14]/70 backdrop-blur-md inline-flex items-center gap-4 font-mono text-[13px] font-semibold uppercase text-[#d8ecf8] hover:border-[#98c0ef]/80 transition-colors"
                >
                  <span>Explore Events</span>
                  <span className="w-[26px] h-[26px] rounded-[4px] bg-[#98c0ef] text-[#05060f] flex items-center justify-center group-hover:bg-[#d8ecf8] transition-colors">
                    <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
                  </span>
                </Link>
              </MagneticButton>

              <MagneticButton strength={0.16}>
                <Link
                  href="/eyes"
                  className="lumen-capsule h-[50px] px-6 rounded-full inline-flex items-center gap-2 font-mono text-xs uppercase"
                >
                  <Sparkles className="w-3.5 h-3.5 text-[#98c0ef]" />
                  <span>Launch NASA Eyes 3D</span>
                </Link>
              </MagneticButton>
            </motion.div>
          </div>
        </div>

        {/* Bottom Support Split */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.44, ease: EASE }}
          className="relative z-10 max-w-[1440px] mx-auto w-full px-6 sm:px-10 lg:px-12 pt-8 flex flex-col sm:flex-row items-start sm:items-end justify-between gap-6"
        >
          <p className="text-sm sm:text-base text-[#c7d3ea] max-w-lg leading-relaxed">
            A student community dedicated to Space Science Technology, Aeronautics, Astrophotography, and Dark-Sky Friendly Lighting since 2018.
          </p>
          <a
            href="#metrics"
            className="inline-flex items-center gap-2 font-mono text-xs uppercase text-[#98c0ef] hover:text-[#d8ecf8] transition-colors"
          >
            <span>Scroll to discover</span>
            <ArrowDown className="w-3.5 h-3.5 text-[#98c0ef] animate-cue" />
          </a>
        </motion.div>
      </section>

      {/* 2. RULED STAT CELLS */}
      <section id="metrics" className="py-16 sm:py-20">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-12">
          <RuledEyebrow align="left">Measured Footprint</RuledEyebrow>
          <div className="mt-8 grid grid-cols-2 lg:grid-cols-4">
            {[
              { label: "Club Heritage", value: "2018", sub: "Founded at CEG (Est. 1794)" },
              { label: "Flagship Events", value: `${EVENTS.length}`, sub: "Spaceweek, AGNI & Techofes" },
              { label: "2026 Crew", value: `${TEAM_MEMBERS.length}`, sub: "Advisor & Domain Executives" },
              { label: "Peak Turnout", value: "200+", sub: "Daily Planetarium & Optics Guests" },
            ].map((stat, i) => (
              <Reveal
                key={stat.label}
                delay={i * 0.08}
                blur
                className="border-l border-[#1b1e2a] px-5 sm:px-7 py-5 min-h-[190px] flex flex-col justify-between"
              >
                <span className="lumen-capsule self-start px-3 py-1 rounded-full font-mono text-[10px] uppercase">
                  {stat.label}
                </span>
                <div>
                  <div className="font-display font-light text-4xl sm:text-[58px] leading-none text-[#d8ecf8]">
                    <CountUpMetric value={stat.value} />
                  </div>
                  <div className="mt-2 font-mono text-[11px] uppercase text-[#81899b]">
                    {stat.sub}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 3. TECHNICAL ORBITAL EXHIBITION */}
      <OrbitalExhibition />

      {/* 4. FANNED EDITORIAL CARD DECK */}
      <section className="py-16 sm:py-24">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-12">
          <FannedEventDeck />
        </div>
      </section>

      {/* 5. LIVE NASA APOD */}
      <section id="apod" className="py-16 sm:py-22">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-12">
          <div className="text-center max-w-2xl mx-auto mb-10 space-y-3">
            <RuledEyebrow>Daily Observatory Feed</RuledEyebrow>
            <TextMaskReveal delay={0.05}>
              <h2 className="font-display font-medium text-4xl sm:text-6xl leading-[1.02] lumen-heading">
                Astronomy Picture of the{" "}
                <span className="font-serif italic font-normal text-[#d8ecf8]">Day</span>
              </h2>
            </TextMaskReveal>
          </div>
          <ApodSection />
        </div>
      </section>

      {/* 6. CLOSING CHOICE PAIR */}
      <section className="py-16 sm:py-24">
        <div className="max-w-[1080px] mx-auto px-6 sm:px-10">
          <div className="text-center mb-10 space-y-3">
            <RuledEyebrow>Next Destinations</RuledEyebrow>
            <TextMaskReveal delay={0.05}>
              <h2 className="font-display font-normal text-3xl sm:text-5xl leading-[1.1] lumen-heading">
                Continue exploring Astroclub AU
              </h2>
            </TextMaskReveal>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Reveal delay={0.05} blur>
              <SpotlightCard className="lumen-glass rounded-[28px] h-full">
                <Link
                  href="/newsletter"
                  className="p-8 sm:p-10 min-h-[260px] flex flex-col justify-between group h-full"
                >
                  <div className="flex items-center justify-between">
                    <span className="instrument-tag">{NEWSLETTERS.length} EDITIONS</span>
                    <ArrowUpRight className="w-5 h-5 text-[#98c0ef] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  </div>
                  <div>
                    <h3 className="font-display font-medium text-2xl sm:text-[30px] text-[#d8ecf8]">
                      Monthly Newsletters
                    </h3>
                    <p className="mt-2 text-sm text-[#9da7ba]">
                      Read our September, October, and November 2025 editions inline or download PDF copies.
                    </p>
                  </div>
                </Link>
              </SpotlightCard>
            </Reveal>

            <Reveal delay={0.14} blur>
              <SpotlightCard className="lumen-glass rounded-[28px] h-full">
                <Link
                  href="/projects"
                  className="p-8 sm:p-10 min-h-[260px] flex flex-col justify-between group h-full"
                >
                  <div className="flex items-center justify-between">
                    <span className="instrument-tag">10 SHOWCASES</span>
                    <ArrowUpRight className="w-5 h-5 text-[#98c0ef] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  </div>
                  <div>
                    <h3 className="font-display font-medium text-2xl sm:text-[30px] text-[#d8ecf8]">
                      Student Astro Projects
                    </h3>
                    <p className="mt-2 text-sm text-[#9da7ba]">
                      Inspect our 10-project observational gallery and meet the 2026 core engineering crew.
                    </p>
                  </div>
                </Link>
              </SpotlightCard>
            </Reveal>
          </div>
        </div>
      </section>
    </div>
  );
}
