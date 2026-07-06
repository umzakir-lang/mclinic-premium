"use client";

import { useTranslations, useMessages } from "next-intl";
import { useEffect, useRef } from "react";
import Image from "next/image";

const VALUE_ICONS: Record<string, React.ReactNode> = {
  evidence: (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
      <path d="M9 12l2 2 4-4" /><circle cx="12" cy="12" r="10" />
    </svg>
  ),
  personal: (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
      <path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2" /><circle cx="12" cy="7" r="4" />
    </svg>
  ),
  tech: (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
      <rect x="2" y="3" width="20" height="14" rx="2" /><path d="M8 21h8M12 17v4" />
    </svg>
  ),
  care: (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
      <path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z" />
    </svg>
  ),
};

const IE = "/photos/Interior%26Exterior";

export function AboutClinic() {
  const t = useTranslations("about");
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) e.target.classList.add("visible"); }),
      { threshold: 0.08 }
    );
    ref.current?.querySelectorAll(".reveal")?.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const messages = useMessages();
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const raw = (messages as any)?.about ?? {};

  const values = (raw.values ?? []).map((v: any) => ({
    icon: v.icon as keyof typeof VALUE_ICONS,
    title: v.title,
    desc: v.desc,
  }));

  const stats = (raw.stats ?? []).map((s: any) => ({
    value: s.value,
    label: s.label,
  }));

  const history = (raw.history ?? []).map((h: any) => ({
    year: h.year,
    text: h.text,
  }));

  return (
    <section id="about" ref={ref} className="py-24 bg-[#f8fbff] relative">
      <div className="absolute top-0 left-0 right-0 h-px" style={{ background: "linear-gradient(90deg, transparent, #b0daff, transparent)" }} />
      <div className="absolute bottom-0 left-0 right-0 h-px" style={{ background: "linear-gradient(90deg, transparent, #b0daff, transparent)" }} />

      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Top: eyebrow + heading + stats */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center mb-16">
          {/* Left text */}
          <div>
            <div className="eyebrow-dark reveal mb-5">{t("eyebrow")}</div>
            <h2 className="reveal reveal-delay-1 font-black text-[#0F172A] leading-tight mb-6"
              style={{ fontSize: "clamp(1.8rem, 3.5vw, 2.8rem)" }}>
              {t("title")}
            </h2>
            <p className="reveal reveal-delay-2 text-[#64748B] text-base leading-relaxed mb-6">
              {t("subtitle")}
            </p>
            <p className="reveal reveal-delay-3 text-[#475569] text-sm leading-relaxed border-l-4 border-[#76b9ff] pl-4 italic mb-4">
              {t("mission")}
            </p>
            {raw.founders && (
              <p className="reveal reveal-delay-3 text-[#64748B] text-xs leading-relaxed">
                {raw.founders}
              </p>
            )}
            <div className="reveal reveal-delay-4 mt-8">
              <button onClick={() => window.dispatchEvent(new CustomEvent("openBookingModal"))}
                className="inline-flex items-center gap-3 px-8 py-4 rounded-full font-bold text-white text-sm transition-all hover:opacity-90"
                style={{ background: "#0f2c54", boxShadow: "0 4px 20px rgba(15,44,84,0.28)" }}>
                {t("cta")}
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <path d="M8 6l6 6-6 6" />
                </svg>
              </button>
            </div>
          </div>

          {/* Right: photo + stats */}
          <div className="reveal reveal-delay-2">
            <div className="relative rounded-3xl overflow-hidden aspect-[4/3] mb-4">
              <Image
                src={`${IE}/MClinic-3.jpg`}
                alt="M Clinic — интерьер клиники"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                style={{ objectFit: "cover" }}
              />
              <div className="absolute inset-0" style={{ background: "linear-gradient(to top, rgba(15,44,84,0.25), transparent)" }} />
            </div>

            {/* Stats row */}
            <div className="grid grid-cols-4 gap-2">
              {stats.map((s: { value: string; label: string }, i: number) => (
                <div key={i} className="text-center py-3 px-2 rounded-2xl bg-white border border-[#E8EFF6]">
                  <div className="font-black text-[#0f2c54] text-lg leading-none mb-0.5">{s.value}</div>
                  <div className="text-[#94A3B8] text-[10px] leading-snug">{s.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Values grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {values.map((v: { icon: string; title: string; desc: string }, i: number) => (
            <div key={i}
              className={`reveal reveal-delay-${i + 2} group p-6 rounded-2xl bg-white border border-[#E8EFF6] hover:border-[#76b9ff] hover:shadow-md transition-all duration-300`}
              onMouseEnter={(e) => { e.currentTarget.style.transform = "translateY(-4px)"; }}
              onMouseLeave={(e) => { e.currentTarget.style.transform = ""; }}>
              <div className="flex items-center justify-center w-11 h-11 rounded-xl mb-4"
                style={{ background: "#EAF4FF", color: "#0f2c54" }}>
                {VALUE_ICONS[v.icon] ?? VALUE_ICONS.evidence}
              </div>
              <h3 className="font-bold text-[#0F172A] text-sm mb-2">{v.title}</h3>
              <p className="text-[#64748B] text-xs leading-relaxed">{v.desc}</p>
            </div>
          ))}
        </div>

        {/* History timeline */}
        {history.length > 0 && (
          <div className="mt-12 reveal">
            <div className="text-center mb-8">
              <span className="text-xs font-black text-[#0f2c54] uppercase tracking-widest">История клиники</span>
            </div>
            <div className="relative">
              {/* Line */}
              <div className="absolute left-0 right-0 top-5 h-px hidden md:block"
                style={{ background: "linear-gradient(90deg, transparent, #b0daff 20%, #b0daff 80%, transparent)" }} />
              <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                {history.map((h: { year: string; text: string }, i: number) => (
                  <div key={i} className="relative flex flex-col items-center text-center">
                    {/* Dot */}
                    <div className="w-10 h-10 rounded-full flex items-center justify-center mb-3 z-10 font-black text-sm"
                      style={{ background: "#0f2c54", color: "white", boxShadow: "0 0 0 4px #EAF4FF" }}>
                      {h.year.slice(2)}
                    </div>
                    <div className="font-black text-[#0f2c54] text-base mb-1">{h.year}</div>
                    <p className="text-[#64748B] text-xs leading-relaxed">{h.text}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
