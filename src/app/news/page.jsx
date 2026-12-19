"use client";
import { useEffect, useState } from "react";
import { ArrowLeft, ArrowRight, ExternalLink, Search } from "lucide-react";
import {
  PageHeader,
  Reveal,
  SpotlightCard,
  StaggerGroup,
  StaggerItem,
} from "@/components/MotionPrimitives";

const ITEMS_PER_PAGE = 9;

export default function NewsPage() {
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(1);

  useEffect(() => {
    let cancelled = false;
    async function load() {
      try {
        const res = await fetch(
          "https://api.spaceflightnewsapi.net/v4/articles/?format=json&limit=60"
        );
        if (!res.ok) throw new Error("Failed");
        const data = await res.json();
        if (!cancelled) {
          setArticles(data.results || []);
          setLoading(false);
        }
      } catch {
        if (!cancelled) {
          setError(true);
          setLoading(false);
        }
      }
    }
    load();
    return () => {
      cancelled = true;
    };
  }, []);

  const filtered = articles.filter((a) => {
    const q = query.trim().toLowerCase();
    if (!q) return true;
    return (
      a.title?.toLowerCase().includes(q) ||
      a.news_site?.toLowerCase().includes(q) ||
      a.summary?.toLowerCase().includes(q)
    );
  });

  const totalPages = Math.max(1, Math.ceil(filtered.length / ITEMS_PER_PAGE));
  const safePage = Math.min(page, totalPages);
  const visible = filtered.slice(
    (safePage - 1) * ITEMS_PER_PAGE,
    safePage * ITEMS_PER_PAGE
  );

  const formatDate = (iso) =>
    new Date(iso).toLocaleDateString("en-IN", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });

  return (
    <div className="pt-24 pb-20">
      <PageHeader
        tag="LIVE TELEMETRY · SPACEFLIGHT NEWS"
        title="Space"
        accent="News"
        description="Real-time dispatches from global space agencies, orbital launches, and deep-space observatories."
        statLabel="Live Dispatches"
        statValue={loading ? "—" : `${filtered.length}`}
        statMeta="Spaceflight News API v4"
      >
        <div className="max-w-md relative">
          <Search className="w-4 h-4 text-[#98c0ef] absolute left-4 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setPage(1);
            }}
            placeholder="Filter by mission, agency, or topic..."
            className="w-full pl-11 pr-4 py-3 rounded-full bg-[#090a14]/90 border border-[#1b1e2a] text-sm text-[#d8ecf8] placeholder:text-[#81899b] focus:outline-none focus:border-[#98c0ef] transition-colors"
          />
        </div>
      </PageHeader>

      <section className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-12 pt-10">
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="lumen-tile rounded-[18px] h-96 skeleton-shimmer" />
            ))}
          </div>
        ) : error ? (
          <Reveal blur>
            <div className="lumen-glass rounded-[20px] p-10 text-center text-[#9da7ba]">
              Unable to load Spaceflight News right now. Please refresh shortly.
            </div>
          </Reveal>
        ) : (
          <>
            <StaggerGroup
              key={`${safePage}-${query}`}
              stagger={0.05}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              {visible.map((article) => (
                <StaggerItem key={article.id} blur>
                  <SpotlightCard className="lumen-tile rounded-[18px] h-full">
                    <article className="h-full flex flex-col">
                      <div className="h-48 bg-[#05060f] overflow-hidden frame-zoom">
                        <img
                          src={article.image_url}
                          alt={article.title}
                          loading="lazy"
                          onError={(e) => {
                            e.currentTarget.src = "/images/newspage.jpg";
                          }}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="p-6 flex-1 flex flex-col justify-between">
                        <div>
                          <div className="font-mono text-[11px] uppercase text-[#98c0ef] mb-2">
                            {article.news_site} · {formatDate(article.published_at)}
                          </div>
                          <h2 className="font-display font-medium text-lg text-[#d8ecf8] leading-snug line-clamp-2">
                            {article.title}
                          </h2>
                          <p className="mt-2.5 text-sm text-[#9da7ba] leading-relaxed line-clamp-3">
                            {article.summary}
                          </p>
                        </div>
                        <div className="mt-5 pt-4 border-t border-[#1b1e2a]">
                          <a
                            href={article.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 font-mono text-xs uppercase text-[#d1e4fa] hover:text-[#98c0ef] group"
                          >
                            <span>Read Full Story</span>
                            <ExternalLink className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                          </a>
                        </div>
                      </div>
                    </article>
                  </SpotlightCard>
                </StaggerItem>
              ))}
            </StaggerGroup>

            <div className="mt-10 flex items-center justify-center gap-4">
              <button
                type="button"
                disabled={safePage === 1}
                onClick={() => {
                  setPage((p) => Math.max(1, p - 1));
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }}
                className="lumen-capsule px-4 py-2 rounded-full font-mono text-xs uppercase inline-flex items-center gap-1.5 disabled:opacity-40"
              >
                <ArrowLeft className="w-3.5 h-3.5" /> Prev
              </button>
              <span className="font-mono text-xs text-[#81899b]">
                {safePage} / {totalPages}
              </span>
              <button
                type="button"
                disabled={safePage === totalPages}
                onClick={() => {
                  setPage((p) => Math.min(totalPages, p + 1));
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }}
                className="lumen-capsule px-4 py-2 rounded-full font-mono text-xs uppercase inline-flex items-center gap-1.5 disabled:opacity-40"
              >
                Next <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </>
        )}
      </section>
    </div>
  );
}
