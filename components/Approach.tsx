"use client";

import { useTranslations } from "next-intl";
import { useEffect, useRef } from "react";

const ICONS = {
  system: (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="3" />
      <path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.93 4.93l2.12 2.12M16.95 16.95l2.12 2.12M4.93 19.07l2.12-2.12M16.95 7.05l2.12-2.12" />
    </svg>
  ),
  evidence: (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M9 12l2 2 4-4" />
      <path d="M21 12c0 4.97-4.03 9-9 9S3 16.97 3 12 7.03 3 12 3s9 4.03 9 9z" />
    </svg>
  ),
  personal: (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2" />
      <circle cx="12" cy="7" r="4" />
    </svg>
  ),
  prevention: (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      <path d="M9 12l2 2 4-4" />
    </svg>
  ),
};

export function Approach() {
  const t = useTranslations("approach");
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) e.target.classList.add("visible"); }),
      { threshold: 0.06 }
    );
    ref.current?.querySelectorAll(".reveal")?.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const items = [0, 1, 2, 3].map((i) => ({
    icon: t(`items.${i}.icon`) as keyof typeof ICONS,
    title: t(`items.${i}.title`),
    desc: t(`items.${i}.desc`),
  }));

  return (
    <section id="approach" ref={ref} className="py-24 relative overflow-hidden"
      style={{ background: "linear-gradient(160deg, #081828 0%, #0f2c54 45%, #0c2346 100%)" }}>

      {/* Dot grid overlay */}
      <div className="absolute inset-0 dot-grid opacity-[0.35] pointer-events-none" />

      {/* Glow orbs */}
      <div className="absolute top-[-120px] right-[-80px] w-[500px] h-[500px] rounded-full pointer-events-none"
        style={{ background: "radial-gradient(circle, rgba(118,185,255,0.12) 0%, transparent 70%)" }} />
      <div className="absolute bottom-[-100px] left-[-60px] w-[400px] h-[400px] rounded-full pointer-events-none"
        style={{ background: "radial-gradient(circle, rgba(118,185,255,0.08) 0%, transparent 70%)" }} />

      {/* Brand watermark */}
      <div className="absolute top-1/2 right-[-60px] -translate-y-1/2 pointer-events-none opacity-[0.04]">
        <svg width="400" height="400" viewBox="0 0 100 100" fill="none">
          <circle cx="50" cy="50" r="47" stroke="white" strokeWidth="2" />
          <circle cx="50" cy="50" r="36" stroke="white" strokeWidth="1.2" />
          <rect x="43" y="20" width="14" height="60" rx="5" fill="white" />
          <rect x="20" y="43" width="60" height="14" rx="5" fill="white" />
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="max-w-2xl mx-auto text-center mb-16">
          <div className="eyebrow reveal justify-center mb-5">{t("eyebrow")}</div>
          <h2 className="reveal reveal-delay-1 font-black text-white leading-tight mb-5"
            style={{ fontSize: "clamp(1.8rem, 3.5vw, 2.8rem)" }}>
            {t("title")}
          </h2>
          <p className="reveal reveal-delay-2 leading-relaxed" style={{ color: "rgba(176,218,255,0.8)", fontSize: "1rem" }}>
            {t("subtitle")}
          </p>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {items.map((item, i) => (
            <div key={i}
              className={`reveal reveal-delay-${i + 2} group relative flex flex-col p-7 rounded-2xl cursor-default transition-all duration-300 overflow-hidden`}
              style={{
                background: "rgba(255,255,255,0.05)",
                border: "1px solid rgba(176,218,255,0.15)",
                backdropFilter: "blur(8px)",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = "rgba(255,255,255,0.09)";
                e.currentTarget.style.borderColor = "rgba(118,185,255,0.4)";
                e.currentTarget.style.transform = "translateY(-4px)";
                e.currentTarget.style.boxShadow = "0 16px 48px rgba(0,0,0,0.3), 0 0 0 1px rgba(118,185,255,0.2)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = "rgba(255,255,255,0.05)";
                e.currentTarget.style.borderColor = "rgba(176,218,255,0.15)";
                e.currentTarget.style.transform = "";
                e.currentTarget.style.boxShadow = "";
              }}>

              {/* Step number */}
              <div className="absolute top-5 right-5 font-black leading-none select-none"
                style={{ fontSize: "3rem", color: "rgba(255,255,255,0.05)" }}>
                {String(i + 1).padStart(2, "0")}
              </div>

              {/* Icon */}
              <div className="flex items-center justify-center w-12 h-12 rounded-xl mb-6 flex-shrink-0"
                style={{ background: "rgba(118,185,255,0.15)", color: "#76b9ff" }}>
                {ICONS[item.icon] ?? ICONS.system}
              </div>

              <h3 className="font-bold text-white text-base mb-3 leading-snug">{item.title}</h3>
              <p className="text-sm leading-relaxed" style={{ color: "rgba(176,218,255,0.7)" }}>{item.desc}</p>

              {/* Bottom accent line */}
              <div className="absolute bottom-0 left-0 h-[2px] w-0 group-hover:w-full transition-all duration-500 rounded-b-2xl"
                style={{ background: "linear-gradient(to right, #76b9ff, transparent)" }} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
