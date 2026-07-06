"use client";

import { useTranslations } from "next-intl";
import Image from "next/image";

const IE = "/photos/Interior%26Exterior";

export function Hero({ locale }: { locale: string }) {
  const t = useTranslations("hero");

  return (
    <section id="hero" className="relative overflow-hidden bg-white pt-[68px]">
      {/* Subtle gradient wash */}
      <div className="absolute inset-0 pointer-events-none"
        style={{ background: "radial-gradient(ellipse 80% 60% at 60% 20%, #dbeeff 0%, transparent 70%)" }} />

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-0 min-h-[calc(100vh-68px)]">

          {/* LEFT: Content */}
          <div className="flex flex-col justify-center py-16 lg:py-20 pr-0 lg:pr-16">

            {/* Headline */}
            <h1 className="font-black text-[#0F172A] leading-[1.02] tracking-[-0.025em] mb-6"
              style={{ fontSize: "clamp(2.4rem, 5vw, 4.5rem)" }}>
              {t("headline1")}{" "}
              <span className="grad-text-blue">{t("headline2")}</span>
            </h1>

            <p className="text-[#64748B] leading-relaxed mb-10 max-w-[480px]"
              style={{ fontSize: "clamp(1rem, 1.5vw, 1.15rem)" }}>
              {t("description")}
            </p>

          </div>

          {/* RIGHT: Photo panel */}
          <div className="hidden lg:flex items-end justify-center relative overflow-hidden">
            <div className="absolute inset-x-0 top-8 bottom-0 rounded-tl-[48px]"
              style={{ background: "linear-gradient(160deg, #dbeeff 0%, #EAF4FF 100%)" }} />

            <div className="relative z-10 w-[92%] h-[90%] flex items-end">
              <Image
                src={`${IE}/MClinic-5.jpg`}
                alt="M Clinic — интегративная медицина"
                fill
                priority
                sizes="50vw"
                style={{ objectFit: "cover", objectPosition: "center top", borderRadius: "32px 32px 0 0" }}
              />
              <div className="absolute bottom-0 left-0 right-0 h-24"
                style={{ background: "linear-gradient(to top, #EAF4FF, transparent)" }} />
            </div>

            {/* Floating card — experience */}
            <div className="absolute top-14 right-6 z-20 rounded-2xl px-4 py-3 glass-light"
              style={{ boxShadow: "0 8px 32px rgba(15,44,84,0.12)" }}>
              <div className="font-black text-[#0f2c54] text-xl leading-none">15+</div>
              <div className="text-[#64748B] text-[11px] mt-1 font-medium">лет опыта</div>
            </div>

            {/* Floating card — evidence */}
            <div className="absolute bottom-28 right-4 z-20 rounded-2xl px-4 py-3 glass-light flex items-center gap-3"
              style={{ boxShadow: "0 8px 32px rgba(15,44,84,0.12)" }}>
              <div className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0"
                style={{ background: "#0f2c54" }}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round">
                  <path d="M20 6L9 17l-5-5" />
                </svg>
              </div>
              <div>
                <div className="font-bold text-[#0f2c54] text-sm leading-none">Доказательная</div>
                <div className="text-[#64748B] text-[11px] mt-0.5">медицина</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
