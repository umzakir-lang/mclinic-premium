"use client";

import { useTranslations } from "next-intl";
import { useEffect, useRef } from "react";

export function HowWeWork() {
  const t = useTranslations("howwework");
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) e.target.classList.add("visible"); }),
      { threshold: 0.08 }
    );
    ref.current?.querySelectorAll(".reveal")?.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const steps = [0, 1, 2].map((i) => ({
    number: t(`steps.${i}.number`),
    title: t(`steps.${i}.title`),
    desc: t(`steps.${i}.desc`),
    detail: t(`steps.${i}.detail`),
  }));

  return (
    <section id="howwework" ref={ref} className="py-24 relative bg-[#f8fbff]">
      <div className="absolute top-0 left-0 right-0 h-px" style={{ background: "linear-gradient(90deg, transparent, #b0daff, transparent)" }} />
      <div className="absolute bottom-0 left-0 right-0 h-px" style={{ background: "linear-gradient(90deg, transparent, #b0daff, transparent)" }} />

      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="eyebrow-dark reveal justify-center mb-4">{t("eyebrow")}</div>
          <h2 className="reveal reveal-delay-1 font-black text-[#0F172A] leading-tight mb-4"
            style={{ fontSize: "clamp(1.8rem, 3.5vw, 2.8rem)" }}>
            {t("title")}
          </h2>
          <p className="reveal reveal-delay-2 text-[#64748B] text-base leading-relaxed">{t("subtitle")}</p>
        </div>

        <div className="relative">
          <div className="hidden lg:block absolute top-[36px] left-[calc(16.66%-16px)] right-[calc(16.66%-16px)] h-px"
            style={{ background: "linear-gradient(90deg, #b0daff, #0f2c54, #b0daff)" }} />

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {steps.map((step, i) => (
              <div key={i} className={`reveal reveal-delay-${i + 2} group relative`}>
                <div className="flex items-center justify-center w-[72px] h-[72px] rounded-full mx-auto lg:mx-0 mb-7 font-black text-xl relative z-10 transition-all duration-300 group-hover:scale-110"
                  style={{ background: "#0f2c54", color: "white", boxShadow: "0 8px 24px rgba(15,44,84,0.22)" }}>
                  {step.number}
                </div>

                <div className="p-7 rounded-2xl border border-[#E8EFF6] bg-white transition-all duration-300 group-hover:border-[#76b9ff] group-hover:shadow-lg group-hover:-translate-y-1">
                  <h3 className="font-bold text-[#0F172A] text-lg mb-3">{step.title}</h3>
                  <p className="text-[#64748B] text-sm leading-relaxed mb-5">{step.desc}</p>
                  <div className="flex items-center gap-2 pt-4 border-t border-[#E8EFF6]">
                    <div className="w-2 h-2 rounded-full flex-shrink-0" style={{ background: "#76b9ff" }} />
                    <span className="text-xs font-semibold text-[#0f2c54]">{step.detail}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
