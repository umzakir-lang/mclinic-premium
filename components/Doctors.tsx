"use client";

import { useTranslations, useMessages } from "next-intl";
import { useEffect, useRef, useState } from "react";

type DoctorItem = {
  name: string;
  position: string;
  specialty: string;
  experience: string;
  education: string;
  category: string;
  photo: string;
  tags: string[];
};

const CATEGORY_ORDER = ["lor", "uzi", "pediatrics", "cardiology", "therapy", "other"] as const;

const INITIALS_COLORS = [
  "#0f2c54", "#1a4a7e", "#2563a8", "#0e6e6e",
  "#7c3aed", "#c2410c", "#0f766e", "#1d4ed8",
];

function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/);
  if (parts.length >= 2) return (parts[0][0] + parts[1][0]).toUpperCase();
  return parts[0].slice(0, 2).toUpperCase();
}

function getColor(name: string): string {
  let hash = 0;
  for (let i = 0; i < name.length; i++) hash = name.charCodeAt(i) + ((hash << 5) - hash);
  return INITIALS_COLORS[Math.abs(hash) % INITIALS_COLORS.length];
}

function InitialsAvatar({ name, size = "large" }: { name: string; size?: "large" | "small" }) {
  const bg = getColor(name);
  const fontSize = size === "large" ? "4rem" : "2.5rem";
  return (
    <div className="w-full h-full flex items-center justify-center"
      style={{ background: `linear-gradient(135deg, ${bg} 0%, ${bg}cc 100%)` }}>
      <span className="font-black text-white" style={{ fontSize, letterSpacing: "0.05em" }}>
        {getInitials(name)}
      </span>
    </div>
  );
}

function DoctorModal({ doc, onClose, ctaLabel, expLabel }: {
  doc: DoctorItem;
  onClose: () => void;
  ctaLabel: string;
  expLabel: string;
}) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  return (
    <div className="fixed inset-0 z-[200] flex items-end sm:items-center justify-center p-0 sm:p-4"
      style={{ background: "rgba(15,44,84,0.6)", backdropFilter: "blur(6px)" }}
      onClick={onClose}>
      <div
        className="relative w-full sm:max-w-lg bg-white rounded-t-3xl sm:rounded-3xl overflow-hidden"
        style={{ maxHeight: "90vh", animation: "slideUp 0.3s ease" }}
        onClick={(e) => e.stopPropagation()}>

        {/* Header */}
        <div className="relative h-48 sm:h-56 flex-shrink-0"
          style={{ background: `linear-gradient(135deg, #0f2c54 0%, #1a4a7e 100%)` }}>
          {doc.photo ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={doc.photo} alt={doc.name}
              className="w-full h-full object-cover object-top opacity-40" />
          ) : (
            <div className="absolute inset-0">
              <InitialsAvatar name={doc.name} size="large" />
              <div className="absolute inset-0" style={{ background: "rgba(15,44,84,0.5)" }} />
            </div>
          )}

          {/* Close */}
          <button onClick={onClose}
            className="absolute top-4 right-4 w-9 h-9 rounded-full flex items-center justify-center transition-all hover:scale-110"
            style={{ background: "rgba(255,255,255,0.2)", backdropFilter: "blur(4px)" }}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round">
              <path d="M18 6 6 18M6 6l12 12" />
            </svg>
          </button>

          {/* Experience badge */}
          <div className="absolute top-4 left-4 px-3 py-1 rounded-full text-xs font-black"
            style={{ background: "rgba(255,255,255,0.95)", color: "#0f2c54" }}>
            {doc.experience} {expLabel}
          </div>

          {/* Name block */}
          <div className="absolute bottom-0 left-0 right-0 p-5"
            style={{ background: "linear-gradient(to top, rgba(15,44,84,0.9) 0%, transparent 100%)" }}>
            <div className="text-[#76b9ff] text-[10px] font-bold tracking-widest uppercase mb-1">
              {doc.position}
            </div>
            <h3 className="font-black text-white text-xl leading-tight">{doc.name}</h3>
          </div>
        </div>

        {/* Body */}
        <div className="overflow-y-auto" style={{ maxHeight: "calc(90vh - 14rem)" }}>
          <div className="p-6 space-y-5">

            {/* Specialty */}
            <p className="text-[#334155] leading-relaxed text-sm">{doc.specialty}</p>

            {/* Education */}
            {doc.education && (
              <div className="rounded-2xl p-4" style={{ background: "#EAF4FF" }}>
                <div className="flex items-center gap-2 mb-2">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#0f2c54" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M22 10v6M2 10l10-5 10 5-10 5z" /><path d="M6 12v5c3 3 9 3 12 0v-5" />
                  </svg>
                  <span className="text-xs font-black text-[#0f2c54] uppercase tracking-wider">Образование</span>
                </div>
                <p className="text-[#334155] text-sm leading-relaxed">{doc.education}</p>
              </div>
            )}

            {/* Tags */}
            {doc.tags.length > 0 && (
              <div className="flex flex-wrap gap-2">
                {doc.tags.map((tag) => (
                  <span key={tag}
                    className="px-3 py-1 text-xs font-semibold rounded-full"
                    style={{ background: "#EAF4FF", color: "#0f2c54" }}>
                    {tag}
                  </span>
                ))}
              </div>
            )}
          </div>

          {/* CTA */}
          <div className="px-6 pb-6">
            <button
              onClick={() => { onClose(); window.dispatchEvent(new CustomEvent("openBookingModal")); }}
              className="w-full py-3.5 rounded-2xl font-black text-sm transition-all duration-200 hover:opacity-90 flex items-center justify-center gap-2"
              style={{ background: "#0f2c54", color: "white" }}>
              {ctaLabel}
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export function Doctors() {
  const t = useTranslations("doctors");
  const ref = useRef<HTMLDivElement>(null);
  const [activeFilter, setActiveFilter] = useState<string>("all");
  const [selectedDoc, setSelectedDoc] = useState<DoctorItem | null>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) e.target.classList.add("visible"); }),
      { threshold: 0.06 }
    );
    ref.current?.querySelectorAll(".reveal")?.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const messages = useMessages();
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const rawItems: any[] = (messages as any)?.doctors?.items ?? [];

  const doctors: DoctorItem[] = rawItems.map((raw) => ({
    name: raw.name ?? "",
    position: raw.position ?? "",
    specialty: raw.specialty ?? "",
    experience: raw.experience ?? "",
    education: raw.education ?? "",
    category: raw.category ?? "other",
    photo: raw.photo ?? "",
    tags: Array.isArray(raw.tags) ? raw.tags.filter(Boolean) : [],
  })).filter((d) => d.name);

  const categories = CATEGORY_ORDER.filter((cat) => doctors.some((d) => d.category === cat));
  const filtered = activeFilter === "all" ? doctors : doctors.filter((d) => d.category === activeFilter);

  return (
    <>
      <section id="doctors" ref={ref} className="py-24 relative overflow-hidden"
        style={{ background: "#f4f8ff" }}>
        <div className="absolute top-0 left-0 right-0 h-px"
          style={{ background: "linear-gradient(90deg, transparent, #b0daff, transparent)" }} />
        <div className="absolute top-0 right-0 w-[500px] h-[500px] rounded-full pointer-events-none"
          style={{ background: "radial-gradient(ellipse, rgba(176,218,255,0.15) 0%, transparent 70%)", transform: "translate(30%, -30%)" }} />

        <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
          {/* Header */}
          <div className="text-center mb-10">
            <div className="eyebrow-dark reveal justify-center mb-5">{t("eyebrow")}</div>
            <h2 className="reveal reveal-delay-1 font-black text-[#0f2c54] leading-tight mb-4"
              style={{ fontSize: "clamp(1.8rem, 3.5vw, 2.8rem)" }}>
              {t("title")}
            </h2>
            <p className="reveal reveal-delay-2 text-[#64748B] max-w-xl mx-auto leading-relaxed">
              {t("subtitle")}
            </p>
          </div>

          {/* Filter tabs */}
          <div className="reveal reveal-delay-2 flex flex-wrap gap-2 justify-center mb-10">
            <button
              onClick={() => setActiveFilter("all")}
              className="px-5 py-2 rounded-full text-sm font-bold transition-all duration-200"
              style={activeFilter === "all"
                ? { background: "#0f2c54", color: "white" }
                : { background: "white", color: "#0f2c54", border: "1.5px solid #b0daff" }}>
              {t("filterAll")}
            </button>
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveFilter(cat)}
                className="px-5 py-2 rounded-full text-sm font-bold transition-all duration-200"
                style={activeFilter === cat
                  ? { background: "#0f2c54", color: "white" }
                  : { background: "white", color: "#0f2c54", border: "1.5px solid #b0daff" }}>
                {t(`categories.${cat}`)}
              </button>
            ))}
          </div>

          {/* Cards grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {filtered.map((doc, i) => (
              <div key={`${doc.name}-${i}`}
                className="group bg-white rounded-3xl overflow-hidden transition-all duration-300 hover:-translate-y-1 cursor-pointer"
                style={{ boxShadow: "0 4px 24px rgba(15,44,84,0.08)", border: "1px solid rgba(176,218,255,0.3)" }}
                onClick={() => setSelectedDoc(doc)}>

                {/* Photo / Initials */}
                <div className="relative h-52 overflow-hidden">
                  {doc.photo ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={doc.photo}
                      alt={doc.name}
                      className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                    />
                  ) : (
                    <InitialsAvatar name={doc.name} size="small" />
                  )}

                  {/* Gradient overlay */}
                  <div className="absolute inset-0"
                    style={{ background: doc.photo
                      ? "linear-gradient(to top, rgba(15,44,84,0.75) 0%, rgba(15,44,84,0.1) 50%, transparent 100%)"
                      : "linear-gradient(to top, rgba(0,0,0,0.55) 0%, transparent 60%)" }} />

                  {/* Experience badge */}
                  <div className="absolute top-3 right-3 px-2.5 py-1 rounded-full text-[11px] font-black"
                    style={{ background: "rgba(255,255,255,0.95)", color: "#0f2c54" }}>
                    {doc.experience} {t("experienceLabel")}
                  </div>

                  {/* "Подробнее" hint on hover */}
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                    <div className="px-4 py-2 rounded-full text-xs font-bold"
                      style={{ background: "rgba(118,185,255,0.9)", color: "#0f2c54" }}>
                      Подробнее →
                    </div>
                  </div>

                  {/* Name overlay */}
                  <div className="absolute bottom-0 left-0 right-0 p-4">
                    <div className="text-[#76b9ff] text-[9px] font-bold tracking-widest uppercase mb-0.5 line-clamp-1">
                      {doc.position}
                    </div>
                    <div className="font-black text-white text-sm leading-tight">{doc.name}</div>
                  </div>
                </div>

                {/* Card body */}
                <div className="p-4">
                  <p className="text-[#64748B] text-xs mb-3 leading-relaxed line-clamp-3">{doc.specialty}</p>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-1 mb-4">
                    {doc.tags.map((tag) => (
                      <span key={tag}
                        className="px-2 py-0.5 text-[10px] font-semibold rounded-full"
                        style={{ background: "#EAF4FF", color: "#0f2c54" }}>
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* CTA */}
                  <button
                    onClick={(e) => { e.stopPropagation(); window.dispatchEvent(new CustomEvent("openBookingModal")); }}
                    className="w-full py-2 rounded-xl text-xs font-bold transition-all duration-200 hover:opacity-90 flex items-center justify-center gap-1.5"
                    style={{ background: "#0f2c54", color: "white" }}>
                    {t("cta")}
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
                      <path d="M5 12h14M12 5l7 7-7 7" />
                    </svg>
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Count indicator */}
          <div className="text-center mt-8 text-sm text-[#94a3b8]">
            {filtered.length} {doctors.length > filtered.length ? `/ ${doctors.length}` : ""} {t("title").toLowerCase()}
          </div>
        </div>
      </section>

      {/* Doctor modal */}
      {selectedDoc && (
        <DoctorModal
          doc={selectedDoc}
          onClose={() => setSelectedDoc(null)}
          ctaLabel={t("cta")}
          expLabel={t("experienceLabel")}
        />
      )}
    </>
  );
}
