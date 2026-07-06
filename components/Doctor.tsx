"use client";

import { useTranslations } from "next-intl";
import { useEffect, useRef } from "react";
import Image from "next/image";

const IE = "/photos/Interior%26Exterior";

export function Doctor({ locale }: { locale: string }) {
  const t = useTranslations("doctor");
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) e.target.classList.add("visible"); }),
      { threshold: 0.08 }
    );
    ref.current?.querySelectorAll(".reveal")?.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const specialties: string[] = [0, 1, 2, 3, 4, 5, 6, 7].map((i) => {
    try { return t(`specialties.${i}`); } catch { return null; }
  }).filter(Boolean) as string[];

  const stats = [0, 1, 2].map((i) => ({
    value: t(`stats.${i}.value`),
    label: t(`stats.${i}.label`),
  }));

  return (
    <section id="doctor" ref={ref} className="py-24 bg-white relative">
      <div className="absolute top-0 left-0 right-0 h-px" style={{ background: "linear-gradient(90deg, transparent, #b0daff, transparent)" }} />

      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">

          {/* LEFT: Photo */}
          <div className="reveal relative">
            <div className="relative rounded-3xl overflow-hidden aspect-[4/5]">
              <Image
                src={`${IE}/MClinic-160.jpg`}
                alt="Доктор Мухтар Умаров — M Clinic"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                style={{ objectFit: "cover", objectPosition: "center top" }}
              />
              {/* Subtle overlay at bottom */}
              <div className="absolute bottom-0 left-0 right-0 h-40"
                style={{ background: "linear-gradient(to top, rgba(15,44,84,0.6), transparent)" }} />
              {/* Name overlay */}
              <div className="absolute bottom-0 left-0 right-0 p-8">
                <div className="text-[#b0daff] text-xs font-bold tracking-widest uppercase mb-1">{t("eyebrow")}</div>
                <h2 className="font-black text-white text-2xl leading-tight">{t("title")}</h2>
                <p className="text-[#b0daff] text-sm mt-1">{t("position")}</p>
              </div>
            </div>

            {/* Stats row below photo */}
            <div className="grid grid-cols-3 gap-3 mt-4">
              {stats.map((stat, i) => (
                <div key={i} className="text-center py-4 px-3 rounded-2xl border border-[#E8EFF6] bg-[#f8fbff]">
                  <div className="font-black text-[#0f2c54] text-xl leading-none mb-1">{stat.value}</div>
                  <div className="text-[#64748B] text-[11px]">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* RIGHT: Info */}
          <div className="flex flex-col">
            <div className="eyebrow-dark reveal mb-5">{t("eyebrow")}</div>

            <h2 className="reveal reveal-delay-1 font-black text-[#0F172A] leading-tight mb-6"
              style={{ fontSize: "clamp(1.8rem, 3.5vw, 2.8rem)" }}>
              {t("title")}
            </h2>

            <p className="reveal reveal-delay-2 text-[#64748B] text-base leading-relaxed mb-8">
              {t("bio")}
            </p>

            {/* Specialties */}
            <div className="reveal reveal-delay-3 mb-8">
              <div className="text-[#0F172A] text-xs font-bold mb-3 tracking-widest uppercase">{t("specializationsTitle")}</div>
              <div className="flex flex-wrap gap-2">
                {specialties.map((spec, i) => (
                  <span key={i}
                    className="px-3 py-1.5 text-xs font-semibold rounded-full border border-[#b0daff] bg-[#EAF4FF] text-[#0f2c54] hover:bg-[#0f2c54] hover:text-white hover:border-[#0f2c54] transition-all duration-200 cursor-default">
                    {spec}
                  </span>
                ))}
              </div>
            </div>

            {/* Certificates */}
            <div className="reveal reveal-delay-4 flex items-center gap-4 p-5 rounded-2xl mb-8 border border-[#b0daff] bg-[#EAF4FF]">
              <div className="flex items-center justify-center w-11 h-11 rounded-xl flex-shrink-0" style={{ background: "#76b9ff" }}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.8">
                  <path d="M12 15l2 2 4-4"/><path d="M4 6h16M4 10h16M4 14h10"/>
                  <rect x="3" y="3" width="18" height="18" rx="3"/>
                </svg>
              </div>
              <div>
                <div className="font-semibold text-[#0f2c54] text-sm">{t("certificatesTitle")}</div>
                <div className="text-[#64748B] text-xs mt-0.5">{t("certificatesDesc")}</div>
              </div>
            </div>

            {/* CTA */}
            <div className="reveal reveal-delay-5">
              <button onClick={() => window.dispatchEvent(new CustomEvent("openBookingModal"))}
                className="inline-flex items-center gap-3 px-8 py-4 rounded-full font-bold text-white text-sm transition-all duration-200 hover:opacity-90 hover:shadow-xl"
                style={{ background: "#0f2c54", boxShadow: "0 4px 20px rgba(15,44,84,0.28)" }}>
                {t("cta")}
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <path d="M8 6l6 6-6 6"/>
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
