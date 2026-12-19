"use client";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Download, ExternalLink, FileText } from "lucide-react";
import { NEWSLETTERS } from "@/data/newsletters";
import { PageHeader, Reveal, SpotlightCard } from "@/components/MotionPrimitives";

export default function NewsletterPage() {
  const [activeId, setActiveId] = useState(NEWSLETTERS[0].id);
  const current = NEWSLETTERS.find((n) => n.id === activeId) || NEWSLETTERS[0];

  return (
    <div className="pt-24 pb-20">
      <PageHeader
        tag={`PUBLICATIONS · ${NEWSLETTERS.length} ISSUES`}
        title="Monthly"
        accent="Newsletters"
        description="Read our curated space science digests inline or download high-resolution PDF copies directly."
        statLabel="Published Issues"
        statValue={`0${NEWSLETTERS.length}`}
        statMeta="Sep – Nov 2025"
      />

      <section className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-12 pt-10 grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-4 space-y-3">
          {NEWSLETTERS.map((nl, idx) => {
            const active = nl.id === current.id;
            return (
              <Reveal key={nl.id} delay={idx * 0.08} y={18}>
                <SpotlightCard
                  className={`rounded-[18px] border transition-all ${
                    active
                      ? "lumen-glass border-[#98c0ef]/60"
                      : "lumen-tile border-[#1b1e2a]"
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setActiveId(nl.id)}
                    className="w-full text-left p-5"
                  >
                    <div className="flex items-center justify-between gap-2 mb-1.5">
                      <span className="font-mono text-[11px] uppercase text-[#98c0ef] inline-flex items-center gap-1.5">
                        <FileText className="w-3.5 h-3.5" />
                        {nl.date}
                      </span>
                      {nl.badge && <span className="instrument-tag">{nl.badge}</span>}
                    </div>
                    <div className="font-display font-medium text-lg text-[#d8ecf8]">
                      {nl.title}
                    </div>
                    <p className="mt-1.5 text-xs text-[#9da7ba] leading-relaxed">
                      {nl.description}
                    </p>
                  </button>
                </SpotlightCard>
              </Reveal>
            );
          })}
        </div>

        <Reveal delay={0.1} blur className="lg:col-span-8">
          <div className="lumen-glass rounded-[24px] p-6 sm:p-8 flex flex-col">
            <AnimatePresence mode="wait">
              <motion.div
                key={current.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              >
                <div className="flex flex-wrap items-center justify-between gap-4 mb-5">
                  <div>
                    <span className="font-mono text-xs uppercase text-[#98c0ef]">
                      {current.date}
                    </span>
                    <h2 className="font-display font-medium text-2xl text-[#d8ecf8] mt-0.5">
                      {current.title}
                    </h2>
                  </div>
                  <div className="flex flex-wrap gap-2.5">
                    <a
                      href={`https://drive.google.com/file/d/${current.fileId}/view`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="sequel-pill h-9 px-4 rounded-full inline-flex items-center gap-1.5 font-mono text-xs uppercase"
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                      <span>Fullscreen</span>
                    </a>
                    <a
                      href={`https://drive.google.com/uc?export=download&id=${current.fileId}`}
                      download
                      className="lumen-capsule h-9 px-4 rounded-full inline-flex items-center gap-1.5 font-mono text-xs uppercase"
                    >
                      <Download className="w-3.5 h-3.5 text-[#98c0ef]" />
                      <span>Download PDF</span>
                    </a>
                  </div>
                </div>

                <div className="w-full h-[540px] rounded-xl overflow-hidden border border-[#1b1e2a] bg-[#05060f]">
                  <iframe
                    src={`https://drive.google.com/file/d/${current.fileId}/preview`}
                    width="100%"
                    height="100%"
                    allow="autoplay"
                    title={current.title}
                  />
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
