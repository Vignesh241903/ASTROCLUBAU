"use client";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Linkedin } from "lucide-react";
import { TEAM_GROUPS, TEAM_MEMBERS } from "@/data/team";
import { PageHeader, SpotlightCard } from "@/components/MotionPrimitives";

export default function TeamPage() {
  const [group, setGroup] = useState("All");
  const filtered =
    group === "All" ? TEAM_MEMBERS : TEAM_MEMBERS.filter((m) => m.group === group);

  return (
    <div className="pt-24 pb-20">
      <PageHeader
        tag="CREW MANIFEST · 2026"
        title="Our"
        accent="Team"
        description="Core leadership and domain executives steering observational astronomy and outreach at CEG."
        statLabel="Active Crew"
        statValue={`${filtered.length}`}
        statMeta={group === "All" ? "2026 Roster" : `Division: ${group}`}
      >
        <div className="flex flex-wrap gap-2">
          {TEAM_GROUPS.map((g) => {
            const active = g === group;
            return (
              <button
                key={g}
                type="button"
                onClick={() => setGroup(g)}
                className={`relative px-4 py-2 font-mono text-xs uppercase border transition-colors ${
                  active
                    ? "border-[#98c0ef] text-[#d8ecf8]"
                    : "border-[#1b1e2a] text-[#81899b] hover:border-[#98c0ef]/40 hover:text-[#d8ecf8]"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="team-filter-pill"
                    transition={{ type: "spring", stiffness: 360, damping: 30 }}
                    className="absolute inset-0 bg-[#10121d] -z-10"
                  />
                )}
                {g}
              </button>
            );
          })}
        </div>
      </PageHeader>

      <section className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-12 pt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        <AnimatePresence mode="popLayout">
          {filtered.map((member, idx) => (
            <motion.div
              key={member.name}
              layout
              initial={{ opacity: 0, y: 20, filter: "blur(5px)" }}
              whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              exit={{ opacity: 0, scale: 0.96 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{
                duration: 0.52,
                delay: Math.min(idx * 0.035, 0.2),
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              <SpotlightCard className="lumen-tile rounded-[18px] h-full">
                <article className="h-full flex flex-col">
                  <div className="relative aspect-square bg-[#05060f] overflow-hidden frame-zoom">
                    <div
                      className="w-full h-full"
                      style={
                        member.imageScale
                          ? {
                              transform: `scale(${member.imageScale})`,
                              transformOrigin: member.imageOrigin || "center",
                            }
                          : undefined
                      }
                    >
                      <img
                        src={member.image}
                        alt={member.name}
                        loading="lazy"
                        style={
                          member.imagePosition
                            ? { objectPosition: member.imagePosition }
                            : undefined
                        }
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="absolute inset-0 photo-veil pointer-events-none" />
                  </div>
                  <div className="p-6 flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <h2 className="font-display font-medium text-xl text-[#d8ecf8]">
                            {member.name}
                          </h2>
                          <p className="mt-1 font-mono text-[11px] uppercase text-[#98c0ef]">
                            {member.position}
                          </p>
                        </div>
                        {member.linkedin && (
                          <a
                            href={member.linkedin}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`${member.name} on LinkedIn`}
                            title={`${member.name} on LinkedIn`}
                            className="shrink-0 inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#1b1e2a] text-[#98c0ef] transition-colors hover:border-[#98c0ef] hover:text-[#d8ecf8]"
                          >
                            <Linkedin className="w-4 h-4" />
                          </a>
                        )}
                      </div>
                      {member.tagline && (
                        <p className="mt-3 text-sm text-[#9da7ba] italic leading-relaxed">
                          &ldquo;{member.tagline}&rdquo;
                        </p>
                      )}
                    </div>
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
