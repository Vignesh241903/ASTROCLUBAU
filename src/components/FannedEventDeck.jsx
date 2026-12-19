"use client";
import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { EVENTS } from "@/data/events";
import { Reveal } from "@/components/MotionPrimitives";

export default function FannedEventDeck() {
  const deck = EVENTS.slice(0, 5);
  const [active, setActive] = useState(0);

  const prev = () => setActive((i) => (i - 1 + deck.length) % deck.length);
  const next = () => setActive((i) => (i + 1) % deck.length);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
      {/* Left Narrative */}
      <Reveal direction="right" y={28} className="lg:col-span-5 space-y-6">
        <span className="instrument-tag inline-block">FIELD ARCHIVE · 2024–25</span>
        <h2 className="font-display font-medium text-4xl sm:text-5xl leading-[0.98] tracking-[-0.03em] lumen-heading">
          Campus events,{" "}
          <span className="font-serif italic font-normal text-[#d8ecf8]">
            staged
          </span>{" "}
          under real skies.
        </h2>
        <p className="text-sm sm:text-base text-[#9da7ba] leading-relaxed">
          Browse our flagship Spaceweek Planetarium Dome, Kugelblitz &apos;25 Dobsonian workshops, and Techofes challenges—or inspect the complete archive.
        </p>

        <div className="flex items-center gap-3 pt-2">
          <motion.button
            type="button"
            aria-label="Previous event card"
            whileTap={{ scale: 0.92 }}
            onClick={prev}
            className="lumen-capsule w-12 h-12 rounded-full flex items-center justify-center"
          >
            <ArrowLeft className="w-4 h-4" />
          </motion.button>
          <motion.button
            type="button"
            aria-label="Next event card"
            whileTap={{ scale: 0.92 }}
            onClick={next}
            className="lumen-capsule w-12 h-12 rounded-full flex items-center justify-center"
          >
            <ArrowRight className="w-4 h-4" />
          </motion.button>
          <span className="ml-2 font-mono text-xs text-[#81899b]">
            0{active + 1} / 0{deck.length}
          </span>
        </div>

        <div className="pt-2">
          <Link
            href="/events"
            className="inline-flex items-center gap-2 font-mono text-xs uppercase text-[#d1e4fa] hover:text-[#98c0ef] transition-colors"
          >
            <span className="underline underline-offset-4">See all {EVENTS.length} events</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </Reveal>

      {/* Right: Design 3 Fanned Editorial Card Stack */}
      <Reveal
        direction="left"
        y={28}
        delay={0.12}
        className="lg:col-span-7 relative h-[450px] sm:h-[470px] flex items-center justify-center"
      >
        {deck.map((ev, idx) => {
          const offset = (idx - active + deck.length) % deck.length;
          const isFront = offset === 0;
          const visible = offset <= 3;
          return (
            <motion.div
              key={ev.id}
              onClick={() => !isFront && setActive(idx)}
              animate={{
                x: offset * 28,
                y: offset * 10,
                rotate: offset * 3.5,
                scale: 1 - offset * 0.05,
                opacity: visible ? 1 - offset * 0.22 : 0,
                zIndex: deck.length - offset,
              }}
              whileHover={isFront ? { y: -4 } : { x: offset * 28 + 6 }}
              transition={{ type: "spring", stiffness: 220, damping: 26 }}
              className={`absolute w-[310px] sm:w-[370px] h-[440px] sm:h-[470px] rounded-[16px] overflow-hidden lumen-glass flex flex-col justify-between ${
                isFront ? "cursor-default" : "cursor-pointer"
              }`}
              style={{ pointerEvents: visible ? "auto" : "none" }}
            >
              <div className="relative h-56 bg-[#05060f] overflow-hidden frame-zoom">
                <img
                  src={ev.image}
                  alt={ev.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 photo-veil" />
                <span className="absolute top-3.5 left-3.5 lumen-capsule px-3 py-1 rounded-full font-mono text-[10px] uppercase">
                  {ev.category}
                </span>
                <span className="absolute top-3.5 right-3.5 font-mono text-[10px] text-[#d8ecf8]/80">
                  {ev.date}
                </span>
              </div>
              <div className="p-6 flex-1 flex flex-col justify-between bg-[#090a14]/90">
                <div>
                  <h3 className="font-display font-medium text-xl text-[#d8ecf8] leading-snug">
                    {ev.title}
                  </h3>
                  <p className="mt-2.5 text-xs sm:text-sm text-[#9da7ba] leading-relaxed line-clamp-3">
                    {ev.summary}
                  </p>
                </div>
                <Link
                  href="/events"
                  className="inline-flex items-center justify-between pt-3 border-t border-[#1b1e2a] font-mono text-[11px] uppercase text-[#98c0ef] hover:text-[#d8ecf8]"
                >
                  <span>Inspect Mission Log</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </motion.div>
          );
        })}
      </Reveal>
    </div>
  );
}
