"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { useTranslations } from "next-intl";

const IE = "/photos/Interior%26Exterior";

const photos = [
  { src: `${IE}/MClinic-20.jpg`,  alt: "Интерьер клиники — зона ожидания", span: "row-span-2" },
  { src: `${IE}/MClinic-170.jpg`, alt: "Архитектурная деталь интерьера",    span: "" },
  { src: `${IE}/MClinic-1.jpg`,   alt: "Фасад M Clinic",                    span: "" },
  { src: `${IE}/MClinic-120.jpg`, alt: "Кабинет — кресло для процедур",     span: "row-span-2" },
  { src: `${IE}/MClinic-150.jpg`, alt: "Таблички врачей",                   span: "" },
  { src: `${IE}/MClinic-160.jpg`, alt: "Кабинет врача — сертификаты",       span: "" },
];

export function Gallery() {
  const t = useTranslations("gallery");
  const ref = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState<number | null>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) e.target.classList.add("visible"); }),
      { threshold: 0.08 }
    );
    ref.current?.querySelectorAll(".reveal")?.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <section id="gallery" ref={ref} className="py-28 bg-white relative overflow-hidden">
      <div className="section-divider absolute top-0 left-0 right-0" />

      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-14">
          <div>
            <div className="eyebrow-dark reveal mb-5">{t("eyebrow")}</div>
            <h2 className="reveal reveal-delay-1 font-black leading-tight text-[#0F172A]"
              style={{ fontSize: "clamp(2rem, 4vw, 3rem)" }}>
              {t("title1")}<br />
              <span className="text-[#0f2c54]">{t("title2")}</span>
            </h2>
          </div>
          <p className="reveal reveal-delay-2 text-[#64748B] text-base max-w-sm leading-relaxed">
            {t("subtitle")}
          </p>
        </div>

        {/* Masonry top row */}
        <div className="grid gap-4 reveal reveal-delay-1"
          style={{ gridTemplateColumns: "repeat(3, 1fr)", gridTemplateRows: "auto" }}>

          {/* Col 1: tall */}
          <div className="relative rounded-2xl overflow-hidden cursor-pointer"
            style={{ gridRow: "span 2", minHeight: 480 }}
            onMouseEnter={() => setActive(0)} onMouseLeave={() => setActive(null)}>
            <Image src={photos[0].src} alt={photos[0].alt} fill
              sizes="(max-width: 1280px) 33vw, 400px"
              style={{ objectFit: "cover", transition: "transform 0.6s ease", transform: active === 0 ? "scale(1.05)" : "scale(1)" }} />
            <div className="absolute inset-0 transition-opacity duration-300"
              style={{ background: "linear-gradient(to top, rgba(9,21,53,0.7), transparent 50%)", opacity: active === 0 ? 1 : 0.4 }} />
            {active === 0 && (
              <div className="absolute bottom-5 left-5 right-5">
                <p className="text-white text-sm font-medium">{photos[0].alt}</p>
              </div>
            )}
          </div>

          {/* Col 2 top */}
          <div className="relative rounded-2xl overflow-hidden cursor-pointer" style={{ minHeight: 230 }}
            onMouseEnter={() => setActive(1)} onMouseLeave={() => setActive(null)}>
            <Image src={photos[1].src} alt={photos[1].alt} fill sizes="33vw"
              style={{ objectFit: "cover", transition: "transform 0.6s ease", transform: active === 1 ? "scale(1.05)" : "scale(1)" }} />
            <div className="absolute inset-0" style={{ background: "rgba(9,21,53,0.2)" }} />
          </div>

          {/* Col 2 bottom */}
          <div className="relative rounded-2xl overflow-hidden cursor-pointer" style={{ minHeight: 230 }}
            onMouseEnter={() => setActive(2)} onMouseLeave={() => setActive(null)}>
            <Image src={photos[2].src} alt={photos[2].alt} fill sizes="33vw"
              style={{ objectFit: "cover", transition: "transform 0.6s ease", transform: active === 2 ? "scale(1.05)" : "scale(1)", objectPosition: "center 40%" }} />
            <div className="absolute inset-0" style={{ background: "rgba(9,21,53,0.15)" }} />
          </div>

          {/* Col 3: tall */}
          <div className="relative rounded-2xl overflow-hidden cursor-pointer"
            style={{ gridRow: "span 2", minHeight: 480 }}
            onMouseEnter={() => setActive(3)} onMouseLeave={() => setActive(null)}>
            <Image src={photos[3].src} alt={photos[3].alt} fill sizes="33vw"
              style={{ objectFit: "cover", transition: "transform 0.6s ease", transform: active === 3 ? "scale(1.05)" : "scale(1)" }} />
            <div className="absolute inset-0 transition-opacity duration-300"
              style={{ background: "linear-gradient(to top, rgba(9,21,53,0.6), transparent 50%)", opacity: active === 3 ? 1 : 0.3 }} />
            {active === 3 && (
              <div className="absolute bottom-5 left-5 right-5">
                <p className="text-white text-sm font-medium">{photos[3].alt}</p>
              </div>
            )}
          </div>
        </div>

        {/* Bottom row: 2 wide photos */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
          {[4, 5].map((idx) => (
            <div key={idx} className="relative rounded-2xl overflow-hidden cursor-pointer" style={{ minHeight: 220 }}
              onMouseEnter={() => setActive(idx)} onMouseLeave={() => setActive(null)}>
              <Image src={photos[idx].src} alt={photos[idx].alt} fill
                sizes="(max-width: 768px) 100vw, 50vw"
                style={{ objectFit: "cover", transition: "transform 0.6s ease", transform: active === idx ? "scale(1.04)" : "scale(1)" }} />
              <div className="absolute inset-0" style={{ background: "rgba(9,21,53,0.15)" }} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
