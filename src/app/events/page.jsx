"use client";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Calendar } from "lucide-react";
import { EVENT_CATEGORIES, EVENTS } from "@/data/events";
import { PageHeader, SpotlightCard } from "@/components/MotionPrimitives";

export default function EventsPage() {
  const [selected, setSelected] = useState("All");
  const filtered =
    selected === "All" ? EVENTS : EVENTS.filter((e) => e.category === selected);

  return (
    <div className="pt-24 pb-20">
      <PageHeader
        tag={`MISSION LOGS · ${EVENTS.length} EVENTS`}
        title="Events &"
        accent="Workshops"
        description="Planetarium domes, Dobsonian visual astronomy workshops, escape rooms, and Spaceweek showcases hosted at CEG."
        statLabel="Logged Missions"
        statValue={`${filtered.length}`}
        statMeta={selected === "All" ? "2024–25 Full Archive" : `Category: ${selected}`}
      >
        <div className="flex flex-wrap gap-2">
          {EVENT_CATEGORIES.map((cat) => {
            const active = cat === selected;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setSelected(cat)}
                className={`relative px-4 py-2 font-mono text-xs uppercase border transition-colors ${
                  active
                    ? "border-[#98c0ef] text-[#d8ecf8]"
                    : "border-[#1b1e2a] text-[#81899b] hover:border-[#98c0ef]/40 hover:text-[#d8ecf8]"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="event-filter-pill"
                    transition={{ type: "spring", stiffness: 360, damping: 30 }}
                    className="absolute inset-0 bg-[#10121d] -z-10"
                  />
                )}
                {cat}
              </button>
            );
          })}
        </div>
      </PageHeader>

      <section className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-12 pt-10 space-y-7">
        <AnimatePresence mode="popLayout">
          {filtered.map((event, idx) => (
            <motion.div
              key={event.id}
              layout
              initial={{ opacity: 0, y: 20, filter: "blur(5px)" }}
              whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              exit={{ opacity: 0, scale: 0.97 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{
                duration: 0.52,
                delay: Math.min(idx * 0.04, 0.14),
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              <SpotlightCard className="lumen-glass rounded-[24px]">
                <article className="grid grid-cols-1 lg:grid-cols-12">
                  <div
                    className={`lg:col-span-5 bg-[#05060f] overflow-hidden frame-zoom ${
                      idx % 2 === 1 ? "lg:order-2" : ""
                    }`}
                  >
                    <img
                      src={event.image}
                      alt={event.title}
                      loading="lazy"
                      className={`w-full h-64 lg:h-full ${
                        event.square ? "object-contain" : "object-cover"
                      }`}
                    />
                  </div>
                  <div
                    className={`lg:col-span-7 p-7 sm:p-10 flex flex-col justify-center ${
                      idx % 2 === 1 ? "lg:order-1" : ""
                    }`}
                  >
                    <div className="flex flex-wrap items-center gap-3 mb-3">
                      <span className="instrument-tag">{event.category}</span>
                      <span className="inline-flex items-center gap-1.5 font-mono text-xs text-[#81899b]">
                        <Calendar className="w-3.5 h-3.5 text-[#98c0ef]" />
                        {event.date}
                      </span>
                    </div>
                    <h2 className="font-display font-medium text-2xl sm:text-3xl text-[#d8ecf8] leading-snug">
                      {event.title}
                    </h2>
                    <p className="mt-4 text-sm sm:text-base text-[#9da7ba] leading-relaxed">
                      {event.summary}
                    </p>
                  </div>
                </article>
              </SpotlightCard>
            </motion.div>
          ))}
        </AnimatePresence>
      </section>
    </div>
  );
}
