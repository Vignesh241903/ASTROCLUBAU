"use client";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Maximize2, X } from "lucide-react";
import { PROJECTS } from "@/data/projects";
import {
  PageHeader,
  SpotlightCard,
  StaggerGroup,
  StaggerItem,
} from "@/components/MotionPrimitives";

export default function ProjectsPage() {
  const [lightboxIdx, setLightboxIdx] = useState(null);
  const lightbox = lightboxIdx !== null ? PROJECTS[lightboxIdx] : null;

  return (
    <div className="pt-24 pb-20">
      <PageHeader
        tag="INSTRUMENTATION & SHOWCASE"
        title="Astro"
        accent="Projects"
        description="A glimpse into the creativity, innovation, and observational exploration built by Astroclub AU members."
        statLabel="Gallery Archive"
        statValue={`${PROJECTS.length}`}
        statMeta="Student Builds & Captures"
      />

      {/* Restored Original 3-Column Card Grid with Luminous Glass Theme */}
      <section className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-12 pt-10">
        <StaggerGroup
          stagger={0.055}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7"
        >
          {PROJECTS.map((project, idx) => (
            <StaggerItem key={project.id} blur>
              <SpotlightCard className="lumen-glass rounded-[24px] h-full group cursor-pointer">
                <article
                  onClick={() => setLightboxIdx(idx)}
                  className="h-full flex flex-col"
                >
                  {/* Image container preserving original h-64 object-contain framing */}
                  <div className="relative w-full h-64 bg-[#05060f]/90 flex items-center justify-center overflow-hidden frame-zoom p-2">
                    <img
                      src={project.image}
                      alt={project.title}
                      loading="lazy"
                      className="max-h-full max-w-full object-contain"
                    />
                    <div className="absolute top-3.5 left-3.5 font-mono text-[10px] uppercase px-2.5 py-1 rounded bg-[#090a14]/85 border border-[#1b1e2a] text-[#98c0ef]">
                      {project.code}
                    </div>
                    <button
                      type="button"
                      aria-label={`Inspect ${project.title}`}
                      onClick={(e) => {
                        e.stopPropagation();
                        setLightboxIdx(idx);
                      }}
                      className="absolute top-3.5 right-3.5 lumen-capsule w-8 h-8 rounded-full flex items-center justify-center opacity-80 group-hover:opacity-100"
                    >
                      <Maximize2 className="w-3.5 h-3.5 text-[#d8ecf8]" />
                    </button>
                  </div>

                  {/* Content */}
                  <div className="p-6 border-t border-[#1b1e2a]/80 flex items-center justify-between gap-3">
                    <div>
                      <div className="font-mono text-[11px] uppercase tracking-wider text-[#98c0ef]">
                        {project.category}
                      </div>
                      <h2 className="mt-1 font-display font-medium text-xl text-[#d8ecf8] group-hover:text-white transition-colors">
                        {project.title}
                      </h2>
                    </div>
                    <span className="font-mono text-xs text-[#81899b]">
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                  </div>
                </article>
              </SpotlightCard>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </section>

      {/* Animated Fullscreen Lightbox */}
      <AnimatePresence>
        {lightbox && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            className="fixed inset-0 z-50 bg-[#05060f]/90 backdrop-blur-md flex items-center justify-center p-4"
            onClick={() => setLightboxIdx(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 8 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="lumen-glass rounded-[24px] max-w-4xl w-full overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="px-6 py-4 border-b border-[#1b1e2a] flex items-center justify-between">
                <div>
                  <span className="font-mono text-[11px] uppercase text-[#98c0ef]">
                    {lightbox.code} · {lightbox.category}
                  </span>
                  <div className="font-display font-medium text-xl text-[#d8ecf8]">
                    {lightbox.title}
                  </div>
                </div>
                <button
                  type="button"
                  aria-label="Close"
                  onClick={() => setLightboxIdx(null)}
                  className="lumen-capsule w-9 h-9 rounded-full flex items-center justify-center"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <div className="bg-[#05060f] flex items-center justify-center max-h-[70vh] p-4">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={lightbox.id}
                    src={lightbox.image}
                    alt={lightbox.title}
                    initial={{ opacity: 0, scale: 0.98 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.25 }}
                    className="max-h-[66vh] w-auto object-contain"
                  />
                </AnimatePresence>
              </div>
              <div className="px-6 py-4 border-t border-[#1b1e2a] flex items-center justify-between">
                <span className="font-mono text-xs text-[#81899b]">
                  {lightboxIdx + 1} / {PROJECTS.length}
                </span>
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxIdx((i) => (i - 1 + PROJECTS.length) % PROJECTS.length)
                    }
                    className="lumen-capsule px-3.5 py-1.5 rounded-full font-mono text-xs uppercase inline-flex items-center gap-1"
                  >
                    <ChevronLeft className="w-3.5 h-3.5" /> Prev
                  </button>
                  <button
                    type="button"
                    onClick={() => setLightboxIdx((i) => (i + 1) % PROJECTS.length)}
                    className="lumen-capsule px-3.5 py-1.5 rounded-full font-mono text-xs uppercase inline-flex items-center gap-1"
                  >
                    Next <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
