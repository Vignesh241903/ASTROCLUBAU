"use client";
import Link from "next/link";
import { ArrowUp, ArrowUpRight } from "lucide-react";
import { NAV_ITEMS, SITE_INFO, SOCIAL_LINKS } from "@/data/site";
import { MinimalClock, Reveal, TextMaskReveal } from "@/components/MotionPrimitives";

export default function Footer() {
  return (
    <footer className="relative z-10 bg-[#070811]/78 backdrop-blur-md border-t border-[#1b1e2a] pt-14 sm:pt-20 pb-10">
      <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-16">
        {/* Design 3 Monumental Mixed-Type Closing Sign-Off */}
        <div className="pb-10 sm:pb-14 border-b border-[#1b1e2a]">
          <Reveal y={14}>
            <div className="font-mono text-xs uppercase tracking-[0.16em] text-[#81899b] mb-4">
              College of Engineering, Guindy · Anna University
            </div>
          </Reveal>
          <TextMaskReveal delay={0.08}>
            <h2 className="font-display font-medium text-5xl sm:text-7xl lg:text-[108px] leading-[0.98] tracking-[-0.03em] text-[#d8ecf8]">
              Look further into the{" "}
              <span className="font-serif italic font-normal text-[#98c0ef]">
                cosmos.
              </span>
            </h2>
          </TextMaskReveal>
        </div>

        {/* Middle Row: Utility Columns + Design 3 Minimal Hand-Only Clocks */}
        <div className="py-10 sm:py-12 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <Reveal delay={0.05} className="lg:col-span-4 space-y-4">
            <div className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#81899b]">
              Observatory Base
            </div>
            <p className="text-sm text-[#c7d3ea] leading-relaxed max-w-sm">
              {SITE_INFO.address}
            </p>
            <div className="space-y-1 text-sm">
              <a
                href={`mailto:${SITE_INFO.email}`}
                className="block text-[#d8ecf8] hover:text-[#98c0ef] transition-colors"
              >
                {SITE_INFO.email}
              </a>
              <a
                href={SITE_INFO.phoneHref}
                className="block text-[#9da7ba] hover:text-[#d8ecf8] transition-colors"
              >
                {SITE_INFO.phone}
              </a>
            </div>
          </Reveal>

          <Reveal delay={0.12} className="lg:col-span-2 space-y-3">
            <div className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#81899b]">
              Explore
            </div>
            <ul className="space-y-2 text-sm text-[#c7d3ea]">
              {NAV_ITEMS.map((item) => (
                <li key={item.link}>
                  <Link
                    href={item.link}
                    className="hover:text-[#d8ecf8] hover:translate-x-0.5 inline-block transition-all"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={0.18} className="lg:col-span-2 space-y-3">
            <div className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#81899b]">
              Channels
            </div>
            <ul className="space-y-2 text-sm text-[#c7d3ea]">
              {SOCIAL_LINKS.map((s) => (
                <li key={s.name}>
                  <a
                    href={s.href}
                    target={s.href.startsWith("mailto:") ? undefined : "_blank"}
                    rel={s.href.startsWith("mailto:") ? undefined : "noopener noreferrer"}
                    className="inline-flex items-center gap-1 hover:text-[#d8ecf8] transition-colors group"
                  >
                    <span>{s.name}</span>
                    <ArrowUpRight className="w-3 h-3 text-[#81899b] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  </a>
                </li>
              ))}
            </ul>
          </Reveal>

          {/* Design 3 Minimal Hand-Only Clock Sculptures */}
          <Reveal delay={0.24} className="lg:col-span-4 flex flex-wrap gap-12 lg:justify-end items-start">
            <MinimalClock label="Chennai (IST)" offsetMinutes={330} />
            <MinimalClock label="UTC Mission" offsetMinutes={0} />
          </Reveal>
        </div>

        {/* Bottom Utility Row */}
        <div className="pt-8 border-t border-[#1b1e2a] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono uppercase text-[#81899b]">
          <div>
            &copy; {new Date().getFullYear()} Astroclub AU · {SITE_INFO.coordinates}
          </div>
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="group inline-flex items-center gap-1.5 text-[#d1e4fa] hover:text-[#98c0ef] transition-colors"
          >
            <span>Back to top</span>
            <ArrowUp className="w-3.5 h-3.5 transition-transform group-hover:-translate-y-0.5" />
          </button>
        </div>
      </div>
    </footer>
  );
}
