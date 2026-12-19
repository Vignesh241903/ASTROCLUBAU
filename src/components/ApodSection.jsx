"use client";
import { useCallback, useEffect, useState } from "react";
import { Calendar, ExternalLink, RefreshCw } from "lucide-react";
import { Reveal, SpotlightCard } from "@/components/MotionPrimitives";

export default function ApodSection() {
  const [apodData, setApodData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  const loadApod = useCallback(async () => {
    setLoading(true);
    setError(false);
    try {
      const res = await fetch("/api/apod");
      if (!res.ok) throw new Error("APOD fetch failed");
      const data = await res.json();
      setApodData(data);
    } catch {
      setError(true);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadApod();
  }, [loadApod]);

  if (loading) {
    return (
      <div className="lumen-glass rounded-[28px] p-8">
        <div className="h-72 skeleton-shimmer rounded-2xl mb-6" />
        <div className="h-6 w-1/2 skeleton-shimmer rounded mb-3" />
        <div className="h-4 w-full skeleton-shimmer rounded" />
      </div>
    );
  }

  if (error || !apodData) {
    return (
      <Reveal blur>
        <div className="lumen-glass rounded-[28px] p-10 text-center">
          <p className="text-[#d8ecf8] font-medium mb-2">
            NASA APOD feed is temporarily unavailable.
          </p>
          <p className="text-sm text-[#81899b]">
            Set <code className="font-mono text-[#98c0ef]">NEXT_PUBLIC_NASA_API_KEY</code> in{" "}
            <code className="font-mono text-[#98c0ef]">.env.local</code> or refresh shortly.
          </p>
        </div>
      </Reveal>
    );
  }

  const formattedDate = apodData.date
    ? new Date(apodData.date).toLocaleDateString("en-IN", {
        year: "numeric",
        month: "long",
        day: "numeric",
      })
    : "";

  return (
    <Reveal blur y={28}>
      <SpotlightCard lift={false} className="lumen-glass rounded-[28px]">
        <div className="grid grid-cols-1 lg:grid-cols-12">
          <div className="lg:col-span-7 bg-[#05060f] flex items-center justify-center min-h-[320px] overflow-hidden frame-zoom">
            {apodData.media_type === "image" ? (
              <img
                src={apodData.url}
                alt={apodData.title}
                className="w-full h-full max-h-[540px] object-cover"
              />
            ) : (
              <iframe
                src={apodData.url}
                title={apodData.title}
                className="w-full aspect-video min-h-[320px]"
                allowFullScreen
              />
            )}
          </div>

          <div className="lg:col-span-5 p-7 sm:p-10 flex flex-col justify-between">
            <div>
              <span className="instrument-tag inline-flex items-center gap-2 mb-4">
                <span className="w-1.5 h-1.5 rounded-full bg-[#98c0ef] animate-pulse" />
                {apodData.fallback ? "OBSERVATORY ARCHIVE · FALLBACK" : "NASA APOD · LIVE FEED"}
              </span>
              <h3 className="font-display font-medium text-2xl sm:text-3xl text-[#d8ecf8] leading-[1.08] tracking-[-0.02em]">
                {apodData.title}
              </h3>
              {formattedDate && (
                <div className="mt-3 inline-flex items-center gap-1.5 font-mono text-xs text-[#81899b]">
                  <Calendar className="w-3.5 h-3.5 text-[#98c0ef]" />
                  <span>{formattedDate}</span>
                </div>
              )}
              <p className="mt-5 text-sm text-[#9da7ba] leading-relaxed line-clamp-[10]">
                {apodData.explanation}
              </p>
            </div>

            {(apodData.hdurl || apodData.fallback) && (
              <div className="mt-6 pt-5 border-t border-[#1b1e2a] flex flex-wrap gap-3">
                {apodData.hdurl && (
                  <a
                    href={apodData.hdurl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="lumen-capsule h-10 px-5 rounded-full inline-flex items-center gap-2 font-mono text-xs uppercase"
                  >
                    <span>Inspect HD Frame</span>
                    <ExternalLink className="w-3.5 h-3.5 text-[#98c0ef]" />
                  </a>
                )}
                {apodData.fallback && (
                  <button
                    type="button"
                    onClick={loadApod}
                    className="lumen-capsule h-10 px-5 rounded-full inline-flex items-center gap-2 font-mono text-xs uppercase"
                  >
                    <RefreshCw className="w-3.5 h-3.5 text-[#98c0ef]" />
                    <span>Retry Live Feed</span>
                  </button>
                )}
              </div>
            )}
          </div>
        </div>
      </SpotlightCard>
    </Reveal>
  );
}
