"use client";

import { useTranslations } from "next-intl";
import { useEffect, useRef } from "react";

export function Blog() {
  const t = useTranslations("blog");
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) e.target.classList.add("visible"); }),
      { threshold: 0.08 }
    );
    ref.current?.querySelectorAll(".reveal")?.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const posts = [0, 1, 2].map((i) => ({
    slug: t(`posts.${i}.slug`),
    category: t(`posts.${i}.category`),
    title: t(`posts.${i}.title`),
    excerpt: t(`posts.${i}.excerpt`),
    date: t(`posts.${i}.date`),
    readTime: t(`posts.${i}.readTime`),
  }));

  const CATEGORY_COLORS: Record<string, { bg: string; color: string }> = {
    "Профилактика": { bg: "#EAF4FF", color: "#0f2c54" },
    "Prevention":   { bg: "#EAF4FF", color: "#0f2c54" },
    "Алдын алу":    { bg: "#EAF4FF", color: "#0f2c54" },
    "Anti-age":     { bg: "#FFF4E6", color: "#B45309" },
    "Неврология":   { bg: "#F0FDF4", color: "#166534" },
    "Neurology":    { bg: "#F0FDF4", color: "#166534" },
  };

  const getBadge = (cat: string) => CATEGORY_COLORS[cat] ?? { bg: "#F1F5F9", color: "#475569" };

  const ICONS = [
    <svg key="0" width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2">
      <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>,
    <svg key="1" width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2">
      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
    </svg>,
    <svg key="2" width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2">
      <circle cx="12" cy="12" r="10" /><polyline points="12 6 12 12 16 14" />
    </svg>,
  ];

  return (
    <section id="blog" ref={ref} className="py-24 bg-white relative">
      <div className="absolute top-0 left-0 right-0 h-px" style={{ background: "linear-gradient(90deg, transparent, #b0daff, transparent)" }} />

      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <div className="eyebrow-dark reveal mb-4">{t("eyebrow")}</div>
            <h2 className="reveal reveal-delay-1 font-black text-[#0F172A] leading-tight"
              style={{ fontSize: "clamp(1.8rem, 3.5vw, 2.8rem)" }}>
              {t("title")}
            </h2>
            <p className="reveal reveal-delay-2 text-[#64748B] text-sm mt-2">{t("subtitle")}</p>
          </div>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {posts.map((post, i) => {
            const badge = getBadge(post.category);
            return (
              <article key={post.slug}
                className={`reveal reveal-delay-${i + 2} group flex flex-col rounded-2xl border border-[#E8EFF6] bg-[#FAFCFF] overflow-hidden hover:border-[#76b9ff] hover:shadow-lg transition-all duration-300`}
                onMouseEnter={(e) => { e.currentTarget.style.transform = "translateY(-4px)"; }}
                onMouseLeave={(e) => { e.currentTarget.style.transform = ""; }}>

                {/* Illustration area */}
                <div className="relative flex items-center justify-center h-40"
                  style={{ background: "linear-gradient(135deg, #EAF4FF 0%, #f4f9ff 100%)" }}>
                  <div style={{ color: "#b0daff" }}>{ICONS[i]}</div>
                  {/* Decorative pattern */}
                  <div className="absolute top-3 right-3 opacity-20">
                    <svg width="48" height="48" viewBox="0 0 100 100" fill="none">
                      <circle cx="50" cy="50" r="45" stroke="#0f2c54" strokeWidth="3"/>
                      <circle cx="50" cy="50" r="30" stroke="#0f2c54" strokeWidth="2"/>
                      <rect x="44" y="22" width="12" height="56" rx="6" fill="#0f2c54"/>
                      <rect x="22" y="44" width="56" height="12" rx="6" fill="#0f2c54"/>
                    </svg>
                  </div>
                </div>

                {/* Content */}
                <div className="flex flex-col flex-1 p-6">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-xs font-bold px-3 py-1 rounded-full"
                      style={{ background: badge.bg, color: badge.color }}>
                      {post.category}
                    </span>
                    <span className="text-[#94A3B8] text-xs">{post.readTime}</span>
                  </div>

                  <h3 className="font-bold text-[#0F172A] text-base leading-snug mb-3 group-hover:text-[#0f2c54] transition-colors">
                    {post.title}
                  </h3>
                  <p className="text-[#64748B] text-sm leading-relaxed flex-1 mb-5">
                    {post.excerpt}
                  </p>

                  <div className="flex items-center justify-between pt-4 border-t border-[#E8EFF6]">
                    <span className="text-[#94A3B8] text-xs">{post.date}</span>
                    <button onClick={() => window.dispatchEvent(new CustomEvent("openBookingModal"))}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0f2c54] hover:gap-2.5 transition-all duration-200">
                      {t("readMore")}
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                        <path d="M5 12h14M12 5l7 7-7 7" />
                      </svg>
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
