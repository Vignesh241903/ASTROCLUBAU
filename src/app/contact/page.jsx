import GoogleMap from "@/components/GoogleMap";
import { ExternalLink, Mail, MapPin, Phone } from "lucide-react";
import { SITE_INFO, SOCIAL_LINKS } from "@/data/site";
import { PageHeader, Reveal, SpotlightCard } from "@/components/MotionPrimitives";

export const metadata = {
  title: "Contact | Astroclub AU",
};

export default function ContactPage() {
  return (
    <div className="pt-24 pb-20">
      <PageHeader
        tag="OBSERVATORY CONTACT · CEG"
        title="Get in"
        accent="touch."
        description="Reach out for star-gazing sessions, campus workshops, collaborations, or joining the Astroclub AU community."
        statLabel="Coordinates"
        statValue="CEG"
        statMeta={SITE_INFO.coordinates}
      />

      <section className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-12 pt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-5 space-y-6">
          <Reveal delay={0.05} blur>
            <SpotlightCard className="lumen-glass rounded-[24px] p-7">
              <div className="space-y-5">
                <div className="font-mono text-xs uppercase text-[#98c0ef]">
                  Direct Channels
                </div>
                <div className="space-y-4 text-sm text-[#c7d3ea]">
                  <div className="flex items-start gap-3">
                    <MapPin className="w-4 h-4 text-[#98c0ef] mt-1 shrink-0" />
                    <span>{SITE_INFO.address}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Phone className="w-4 h-4 text-[#98c0ef] shrink-0" />
                    <a href={SITE_INFO.phoneHref} className="hover:text-[#d8ecf8]">
                      {SITE_INFO.phone}
                    </a>
                  </div>
                  <div className="flex items-center gap-3">
                    <Mail className="w-4 h-4 text-[#98c0ef] shrink-0" />
                    <a href={`mailto:${SITE_INFO.email}`} className="hover:text-[#d8ecf8]">
                      {SITE_INFO.email}
                    </a>
                  </div>
                </div>
              </div>
            </SpotlightCard>
          </Reveal>

          <Reveal delay={0.12} blur>
            <SpotlightCard className="lumen-glass rounded-[24px] p-7">
              <div>
                <div className="font-mono text-xs uppercase text-[#98c0ef] mb-4">
                  Community &amp; Socials
                </div>
                <div className="grid grid-cols-2 gap-3">
                  {SOCIAL_LINKS.map((s) => (
                    <a
                      key={s.name}
                      href={s.href}
                      target={s.href.startsWith("mailto:") ? undefined : "_blank"}
                      rel={s.href.startsWith("mailto:") ? undefined : "noopener noreferrer"}
                      className="lumen-capsule px-4 py-2.5 rounded-full font-mono text-xs uppercase flex items-center justify-between group"
                    >
                      <span>{s.name}</span>
                      <ExternalLink className="w-3.5 h-3.5 text-[#98c0ef] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </a>
                  ))}
                </div>
              </div>
            </SpotlightCard>
          </Reveal>
        </div>

        <Reveal delay={0.15} blur className="lg:col-span-7">
          <GoogleMap />
        </Reveal>
      </section>
    </div>
  );
}
