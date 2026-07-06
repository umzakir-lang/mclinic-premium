"use client";

import { useTranslations } from "next-intl";
import { useEffect, useRef, useState } from "react";

const ICONS: Record<string, React.ReactNode> = {
  checkup: (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
      <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
  ),
  antiage: (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
    </svg>
  ),
  cardiology: (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
      <path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z" />
    </svg>
  ),
  endocrinology: (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83" />
    </svg>
  ),
};

export function Checkups() {
  const t = useTranslations("checkups");
  const ref = useRef<HTMLDivElement>(null);
  const [hovered, setHovered] = useState<number | null>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) e.target.classList.add("visible"); }),
      { threshold: 0.06 }
    );
    ref.current?.querySelectorAll(".reveal")?.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const items = [0, 1, 2, 3].map((i) => ({
    slug: t(`items.${i}.slug`),
    icon: t(`items.${i}.icon`),
    name: t(`items.${i}.name`),
    short: t(`items.${i}.short`),
    desc: t(`items.${i}.desc`),
    price: t(`items.${i}.price`),
    tags: [0, 1, 2].map((j) => { try { return t(`items.${i}.tags.${j}`); } catch { return null; } }).filter(Boolean) as string[],
  }));

  return (
    <section id="checkups" ref={ref} className="py-24 relative" style={{ background: "linear-gradient(180deg, #EAF4FF 0%, #f8fbff 100%)" }}>
      <div className="absolute top-0 left-0 right-0 h-px" style={{ background: "linear-gradient(90deg, transparent, #76b9ff, transparent)" }} />

      {/* Brand pattern */}
      <div className="absolute top-16 right-[-60px] pointer-events-none opacity-[0.06]">
        <svg width="320" height="320" viewBox="0 0 100 100" fill="none">
          <circle cx="50" cy="50" r="47" stroke="#0f2c54" strokeWidth="2"/>
          <circle cx="50" cy="50" r="36" stroke="#0f2c54" strokeWidth="1.2"/>
          <rect x="43" y="20" width="14" height="60" rx="5" fill="#0f2c54"/>
          <rect x="20" y="43" width="60" height="14" rx="5" fill="#0f2c54"/>
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div className="mb-14">
          <div className="eyebrow-dark reveal mb-4">{t("eyebrow")}</div>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <h2 className="reveal reveal-delay-1 font-black text-[#0F172A] leading-tight"
              style={{ fontSize: "clamp(1.8rem, 3.5vw, 2.8rem)" }}>
              {t("title")}
            </h2>
            <p className="reveal reveal-delay-2 text-[#64748B] text-sm leading-relaxed max-w-sm">
              {t("subtitle")}
            </p>
          </div>

          {/* Why checkup banner */}
          <div className="reveal reveal-delay-3 mt-8 p-5 rounded-2xl flex flex-col sm:flex-row items-start sm:items-center gap-4"
            style={{ background: "white", border: "1.5px solid #b0daff", boxShadow: "0 4px 20px rgba(118,185,255,0.12)" }}>
            <div className="flex items-center justify-center w-11 h-11 rounded-xl shrink-0" style={{ background: "#EAF4FF" }}>
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#0f2c54" strokeWidth="2">
                <path d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <p className="text-[#475569] text-sm leading-relaxed">
              <span className="font-semibold text-[#0f2c54]">{t("whyTitle")} </span>
              {t("whyText")}
            </p>
          </div>
        </div>

        {/* Cards grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {items.map((item, i) => {
            const active = hovered === i;
            return (
              <div key={item.slug}
                className="group flex flex-col p-6 rounded-2xl border cursor-pointer transition-all duration-300 reveal"
                style={{
                  background: active ? "white" : "rgba(255,255,255,0.7)",
                  borderColor: active ? "#76b9ff" : "#d0e8ff",
                  boxShadow: active ? "0 12px 40px rgba(118,185,255,0.2)" : "0 2px 12px rgba(118,185,255,0.08)",
                  transform: active ? "translateY(-6px)" : "",
                  backdropFilter: "blur(4px)",
                }}
                onMouseEnter={() => setHovered(i)}
                onMouseLeave={() => setHovered(null)}
              >
                {/* Icon */}
                <div className="flex items-center justify-center w-12 h-12 rounded-xl mb-5 transition-all duration-200"
                  style={{ color: "#0f2c54", background: active ? "rgba(118,185,255,0.2)" : "#EAF4FF" }}>
                  {ICONS[item.icon] ?? ICONS.checkup}
                </div>

                {/* Price badge */}
                <div className="mb-4">
                  <span className="inline-block px-3 py-1 text-xs font-bold rounded-full"
                    style={{ background: active ? "#0f2c54" : "#EAF4FF", color: active ? "white" : "#0f2c54" }}>
                    {item.price}
                  </span>
                </div>

                <h3 className="font-bold text-[#0F172A] text-base mb-1.5">{item.name}</h3>
                <p className="text-[#94A3B8] text-xs mb-3 font-medium">{item.short}</p>
                <p className="text-[#64748B] text-sm mb-5 leading-relaxed flex-1">{item.desc}</p>

                <div className="flex flex-wrap gap-1.5 mb-5">
                  {item.tags.map((tag) => (
                    <span key={tag} className="px-2.5 py-1 text-xs font-medium rounded-full"
                      style={{ background: "#EAF4FF", color: "#0f2c54" }}>
                      {tag}
                    </span>
                  ))}
                </div>

                <button
                  className="inline-flex items-center justify-center gap-1.5 w-full py-2.5 text-sm font-semibold rounded-xl transition-all duration-200"
                  style={{
                    background: active ? "#0f2c54" : "transparent",
                    color: active ? "white" : "#0f2c54",
                    border: active ? "none" : "1.5px solid #b0daff",
                  }}
                  onClick={(e) => { e.stopPropagation(); window.dispatchEvent(new CustomEvent("openBookingModal")); }}>
                  {t("cta")}
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <path d="M5 12h14M12 5l7 7-7 7" />
                  </svg>
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
