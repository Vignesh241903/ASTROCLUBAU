import Link from "next/link";
import { ArrowRight } from "lucide-react";
import {
  PageHeader,
  Reveal,
  RuledEyebrow,
  SpotlightCard,
} from "@/components/MotionPrimitives";

export const metadata = {
  title: "About | Astroclub AU",
};

export default function AboutPage() {
  return (
    <div className="pt-24 pb-20">
      <PageHeader
        tag="ABOUT · EST. 2018"
        title="To inspire humanity in"
        accent="Science"
        titleSuffix=" and Astronomy."
        description="Active at College of Engineering, Guindy (Anna University) since 2018—connecting students to observational astronomy, space research, and Dark-Sky Friendly Lighting practices."
        statLabel="Campus Heritage"
        statValue="1794"
        statMeta="CEG · Anna University"
      />

      <section className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-12 py-14 space-y-16">
        {/* Anna University */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <Reveal direction="right" y={24} className="lg:col-span-6 space-y-4">
            <RuledEyebrow align="left">Institution · 1794</RuledEyebrow>
            <h2 className="font-display font-medium text-3xl sm:text-4xl text-[#d8ecf8]">
              Anna University, Chennai
            </h2>
            <p className="text-sm sm:text-base text-[#9da7ba] leading-relaxed">
              Established in 1794, Anna University is Asia&apos;s oldest technical institution, serving over 12,000 students and nearly 1,000 faculty members with &ldquo;A++&rdquo; NAAC accreditation and national leadership in sustainability and SDG 7 (Affordable and Clean Energy).
            </p>
          </Reveal>
          <Reveal direction="left" y={24} delay={0.08} blur className="lg:col-span-6">
            <SpotlightCard className="rounded-[20px] border border-[#1b1e2a] frame-zoom">
              <img
                src="/images/ceg_front_view.jpg"
                alt="CEG Campus Front View"
                className="w-full object-cover"
              />
            </SpotlightCard>
          </Reveal>
        </div>

        {/* Club Intro */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <Reveal direction="right" y={24} delay={0.08} blur className="lg:col-span-6 order-2 lg:order-1">
            <SpotlightCard className="rounded-[20px] border border-[#1b1e2a] frame-zoom">
              <img
                src="/images/club_open_call.jpg"
                alt="Astroclub AU Open Call"
                className="w-full object-cover"
              />
            </SpotlightCard>
          </Reveal>
          <Reveal direction="left" y={24} className="lg:col-span-6 order-1 lg:order-2 space-y-4">
            <RuledEyebrow align="left">Club Story · 2018</RuledEyebrow>
            <h2 className="font-display font-medium text-3xl sm:text-4xl text-[#d8ecf8]">
              Built by CEG space enthusiasts
            </h2>
            <p className="text-sm sm:text-base text-[#9da7ba] leading-relaxed">
              Since our inception in 2018, we have conducted flagship Spaceweek exhibitions, telescope workshops, and discussions on astronomy—motivating students to pursue space-based careers through our global alumni network.
            </p>
          </Reveal>
        </div>

        {/* Vision */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <Reveal direction="right" y={24} className="lg:col-span-6 space-y-4">
            <RuledEyebrow align="left">Dark-Sky Initiative</RuledEyebrow>
            <h2 className="font-display font-medium text-3xl sm:text-4xl text-[#d8ecf8]">
              Preserving our night skies
            </h2>
            <p className="text-sm sm:text-base text-[#9da7ba] leading-relaxed">
              We strive to make astronomy accessible to the public, educate students about research in space sciences, and champion Dark-Sky Friendly Lighting practices so night skies remain visible for future generations.
            </p>
            <div className="pt-4">
              <Link
                href="/team"
                className="sequel-pill h-11 px-6 rounded-full inline-flex items-center gap-2 text-sm font-medium"
              >
                <span>Meet the 2026 Crew</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </Reveal>
          <Reveal direction="left" y={24} delay={0.08} blur className="lg:col-span-6">
            <SpotlightCard className="rounded-[20px] border border-[#1b1e2a] frame-zoom">
              <img
                src="/images/juniors meet-2.jpg"
                alt="Astroclub AU Juniors Meet"
                className="w-full object-cover"
              />
            </SpotlightCard>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
