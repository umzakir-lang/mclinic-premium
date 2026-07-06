"use client";

import { useTranslations, useMessages } from "next-intl";
import { useEffect, useRef, useState } from "react";

function Stars({ rating }: { rating: number }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: 5 }).map((_, i) => (
        <svg key={i} width="13" height="13" viewBox="0 0 24 24"
          fill={i < rating ? "#0f2c54" : "none"}
          stroke={i < rating ? "#0f2c54" : "#CBD5E1"}
          strokeWidth="1.5">
          <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
        </svg>
      ))}
    </div>
  );
}

const AVATAR_BG = [
  "linear-gradient(135deg, #0a1e35, #0f2c54)",
  "linear-gradient(135deg, #0f2c54, #1a5fa8)",
  "linear-gradient(135deg, #1a5fa8, #76b9ff)",
  "linear-gradient(135deg, #0a1e35, #1a4a7a)",
  "linear-gradient(135deg, #0f2c54, #0a2a52)",
  "linear-gradient(135deg, #1a4a7a, #0f2c54)",
];

const PER_PAGE = 3;

export function Reviews() {
  const t = useTranslations("reviews");
  const messages = useMessages();
  const ref = useRef<HTMLDivElement>(null);
  const [page, setPage] = useState(0);

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const rawItems: any[] = (messages as any)?.reviews?.items ?? [];
  const items = rawItems.map((r) => ({
    name: r.name ?? "",
    service: r.service ?? "",
    rating: parseInt(r.rating ?? "5", 10),
    text: r.text ?? "",
  })).filter((r) => r.name && r.text);

  const totalPages = Math.ceil(items.length / PER_PAGE);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) e.target.classList.add("visible"); }),
      { threshold: 0.06 }
    );
    ref.current?.querySelectorAll(".reveal")?.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const id = setInterval(() => setPage((p) => (p + 1) % totalPages), 5500);
    return () => clearInterval(id);
  }, [totalPages]);

  const initials = (name: string) => name.trim().split(/\s+/).map((w) => w[0]).join("").slice(0, 2).toUpperCase();

  const visibleItems = items.slice(page * PER_PAGE, page * PER_PAGE + PER_PAGE);
  const mobileItem = items[page * PER_PAGE] ?? items[0];

  return (
    <section id="reviews" ref={ref} className="py-24 relative"
      style={{ background: "linear-gradient(180deg, #ffffff 0%, #f4f9ff 100%)" }}>
      <div className="section-divider absolute top-0 left-0 right-0" />

      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div>
            <div className="eyebrow-dark reveal mb-4">{t("eyebrow")}</div>
            <h2 className="reveal reveal-delay-1 font-black text-[#0F172A] leading-tight"
              style={{ fontSize: "clamp(1.8rem, 3.5vw, 2.8rem)" }}>
              {t("title")}
            </h2>
            <p className="reveal reveal-delay-2 text-[#64748B] text-sm mt-3 max-w-sm">{t("subtitle")}</p>
          </div>

          {/* Rating badge */}
          <div className="reveal reveal-delay-3 flex items-center gap-4 p-5 rounded-2xl"
            style={{ background: "white", border: "1.5px solid #E8EFF6", boxShadow: "0 4px 20px rgba(15,44,84,0.06)" }}>
            <div>
              <div className="font-black text-[#0f2c54] text-3xl leading-none">5.0</div>
              <div className="flex gap-0.5 mt-1.5">
                {Array.from({ length: 5 }).map((_, i) => (
                  <svg key={i} width="13" height="13" viewBox="0 0 24 24" fill="#0f2c54" stroke="none">
                    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                  </svg>
                ))}
              </div>
            </div>
            <div className="w-px h-10 bg-[#E8EFF6]" />
            <div>
              <div className="font-bold text-[#0F172A] text-sm">2GIS · Google</div>
              <div className="text-[#94A3B8] text-xs mt-0.5">{items.length}+ отзывов</div>
            </div>
          </div>
        </div>

        {/* Desktop grid — 3 карточки */}
        <div className="hidden lg:grid grid-cols-3 gap-5">
          {visibleItems.map((item, i) => {
            const globalIdx = page * PER_PAGE + i;
            return (
              <div key={globalIdx}
                className="relative flex flex-col p-6 rounded-2xl border transition-all duration-300 overflow-hidden"
                style={{
                  background: "white",
                  borderColor: i === 0 ? "#76b9ff" : "#E8EFF6",
                  boxShadow: i === 0
                    ? "0 12px 40px rgba(118,185,255,0.2), 0 2px 8px rgba(15,44,84,0.06)"
                    : "0 2px 8px rgba(15,44,84,0.04)",
                  transform: i === 0 ? "translateY(-3px)" : "",
                }}>
                <div className="absolute left-0 top-4 bottom-4 w-[3px] rounded-full"
                  style={{ background: i === 0 ? "#0f2c54" : "transparent" }} />
                <div className="text-[64px] font-black leading-none select-none mb-1"
                  style={{ color: i === 0 ? "rgba(15,44,84,0.08)" : "rgba(15,44,84,0.04)", fontFamily: "Georgia, serif", lineHeight: 1 }}>
                  "
                </div>
                <p className="text-[#475569] text-sm leading-relaxed flex-1 mb-5">{item.text}</p>
                <div className="flex items-center justify-between pt-4"
                  style={{ borderTop: `1px solid ${i === 0 ? "#EAF4FF" : "#F1F5F9"}` }}>
                  <div className="flex items-center gap-3">
                    <div className="flex items-center justify-center w-9 h-9 rounded-full font-bold text-white text-xs flex-shrink-0"
                      style={{ background: AVATAR_BG[globalIdx % AVATAR_BG.length] }}>
                      {initials(item.name)}
                    </div>
                    <div>
                      <div className="font-semibold text-[#0F172A] text-sm leading-none">{item.name}</div>
                      <div className="text-[#94A3B8] text-xs mt-0.5">{item.service}</div>
                    </div>
                  </div>
                  <Stars rating={item.rating} />
                </div>
              </div>
            );
          })}
        </div>

        {/* Mobile */}
        <div className="lg:hidden">
          <div className="relative p-6 rounded-2xl border border-[#76b9ff] overflow-hidden"
            style={{ background: "white", boxShadow: "0 8px 32px rgba(118,185,255,0.15)" }}>
            <div className="absolute left-0 top-4 bottom-4 w-[3px] rounded-full" style={{ background: "#0f2c54" }} />
            <div className="text-[64px] font-black leading-none select-none mb-1"
              style={{ color: "rgba(15,44,84,0.06)", fontFamily: "Georgia, serif" }}>
              "
            </div>
            <p className="text-[#475569] text-sm leading-relaxed mb-5">{mobileItem.text}</p>
            <div className="flex items-center justify-between pt-4 border-t border-[#EAF4FF]">
              <div className="flex items-center gap-3">
                <div className="flex items-center justify-center w-9 h-9 rounded-full font-bold text-white text-xs"
                  style={{ background: AVATAR_BG[page % AVATAR_BG.length] }}>
                  {initials(mobileItem.name)}
                </div>
                <div>
                  <div className="font-semibold text-[#0F172A] text-sm">{mobileItem.name}</div>
                  <div className="text-[#94A3B8] text-xs mt-0.5">{mobileItem.service}</div>
                </div>
              </div>
              <Stars rating={mobileItem.rating} />
            </div>
          </div>
        </div>

        {/* Nav dots + arrows */}
        <div className="flex items-center justify-center gap-3 mt-8">
          <button onClick={() => setPage((p) => (p - 1 + totalPages) % totalPages)}
            className="w-8 h-8 rounded-full flex items-center justify-center transition-all hover:opacity-80"
            style={{ background: "#EAF4FF", color: "#0f2c54" }}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
              <path d="M15 18l-6-6 6-6" />
            </svg>
          </button>

          <div className="flex gap-1.5">
            {Array.from({ length: totalPages }).map((_, i) => (
              <button key={i} onClick={() => setPage(i)}
                className="rounded-full transition-all duration-300"
                style={{ width: i === page ? 20 : 6, height: 6, background: i === page ? "#0f2c54" : "#CBD5E1" }} />
            ))}
          </div>

          <button onClick={() => setPage((p) => (p + 1) % totalPages)}
            className="w-8 h-8 rounded-full flex items-center justify-center transition-all hover:opacity-80"
            style={{ background: "#EAF4FF", color: "#0f2c54" }}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
              <path d="M9 18l6-6-6-6" />
            </svg>
          </button>
        </div>

        <div className="text-center mt-3 text-xs text-[#94A3B8]">
          {page * PER_PAGE + 1}–{Math.min(page * PER_PAGE + PER_PAGE, items.length)} из {items.length} отзывов
        </div>
      </div>
    </section>
  );
}
