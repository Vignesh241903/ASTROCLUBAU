"use client";
import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { NAV_ITEMS } from "@/data/site";
import { FlipLabel } from "@/components/MotionPrimitives";

function isNavActive(pathname, link) {
  const current = (pathname || "/").toLowerCase();
  const target = link.toLowerCase();
  if (target === "/") return current === "/";
  return current === target || current.startsWith(`${target}/`);
}

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed top-0 inset-x-0 z-40">
      {/* Subtle dark-to-transparent contrast veil */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-32 pointer-events-none bg-gradient-to-b from-[#05060f]/95 via-[#05060f]/60 to-transparent"
      />

      <div className="relative max-w-[1440px] mx-auto px-5 sm:px-8 h-24 flex items-center justify-between gap-4">
        {/* Identity */}
        <Link href="/" className="inline-flex items-center gap-3.5 group shrink-0">
          <img
            src="/images/astrologo-circle.png"
            alt="Astroclub AU"
            className="w-10 h-10 rounded-full border border-[#98c0ef]/45 object-cover transition-transform duration-300 group-hover:scale-105 group-hover:border-[#d8ecf8]"
          />
          <div className="flex flex-col">
            <span className="font-display font-medium text-base sm:text-[17px] tracking-[-0.02em] text-[#d8ecf8]">
              Astroclub AU
            </span>
            <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#81899b]">
              CEG · EST. 2018
            </span>
          </div>
        </Link>

        {/* Option A: Unified Floating Frosted Glass Dock */}
        <nav
          aria-label="Primary Navigation"
          className="hidden lg:flex items-center gap-1 h-[50px] px-2 rounded-full bg-[#090b16]/75 backdrop-blur-xl border border-[#98c0ef]/22 shadow-[0_12px_36px_rgba(0,0,0,0.45),inset_0_1px_1px_rgba(216,236,248,0.22),0_0_28px_rgba(152,192,239,0.08)]"
        >
          {NAV_ITEMS.map((item) => {
            const active = isNavActive(pathname, item.link);
            return (
              <Link
                key={item.link}
                href={item.link}
                className={`relative group h-9 px-3.5 xl:px-4 rounded-full inline-flex items-center font-mono text-xs uppercase tracking-[0.04em] transition-colors duration-200 ${
                  active
                    ? "text-[#ffffff]"
                    : "text-[#9da7ba] hover:text-[#d8ecf8]"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="nav-dock-active-pill"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    className="absolute inset-0 rounded-full bg-[#98c0ef]/22 border border-[#d8ecf8]/45 shadow-[0_0_20px_rgba(152,192,239,0.38),inset_0_1px_1px_rgba(216,236,248,0.35)] -z-10"
                  />
                )}
                <FlipLabel>{item.name}</FlipLabel>
              </Link>
            );
          })}
        </nav>

        {/* Right: Option B Luminous Glowing Glass Capsule + Mobile Trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <Link
            href="/contact"
            className="group h-11 px-6 rounded-full inline-flex items-center gap-2 font-mono text-xs font-medium uppercase tracking-[0.08em] text-[#d8ecf8] bg-[#101628]/75 backdrop-blur-xl border border-[#98c0ef]/55 shadow-[0_0_24px_rgba(152,192,239,0.28),inset_0_1px_1px_rgba(216,236,248,0.35)] hover:bg-[#16203a]/90 hover:border-[#d8ecf8]/85 hover:shadow-[0_0_32px_rgba(152,192,239,0.48),inset_0_1px_1px_rgba(255,255,255,0.45)] hover:-translate-y-0.5 transition-all duration-300"
          >
            <FlipLabel>Contact</FlipLabel>
            <ArrowUpRight className="w-4 h-4 text-[#98c0ef] group-hover:text-[#d8ecf8] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>

          <button
            type="button"
            aria-label="Toggle Menu"
            onClick={() => setOpen((v) => !v)}
            className="lg:hidden w-11 h-11 rounded-full border border-[#98c0ef]/30 bg-[#090a14]/90 text-[#d8ecf8] flex items-center justify-center hover:border-[#98c0ef]/70 transition-colors"
          >
            {open ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Animated Mobile Drawer */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="lg:hidden relative bg-[#070811]/95 backdrop-blur-xl border-y border-[#1b1e2a] px-6 py-5 space-y-2"
          >
            {NAV_ITEMS.map((item, idx) => {
              const active = isNavActive(pathname, item.link);
              return (
                <motion.div
                  key={item.link}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.03, duration: 0.25 }}
                >
                  <Link
                    href={item.link}
                    onClick={() => setOpen(false)}
                    className={`block py-2.5 px-4 rounded-full font-mono text-xs uppercase tracking-[0.06em] transition-colors ${
                      active
                        ? "bg-[#98c0ef]/20 border border-[#98c0ef]/50 text-[#ffffff]"
                        : "text-[#9da7ba] hover:text-[#d8ecf8] hover:bg-[#10121d]"
                    }`}
                  >
                    {item.name}
                  </Link>
                </motion.div>
              );
            })}
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
