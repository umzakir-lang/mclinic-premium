"use client";

import { useTranslations } from "next-intl";
import { useEffect, useRef, useState } from "react";

export function BookingForm() {
  const t = useTranslations("form");
  const ref = useRef<HTMLDivElement>(null);
  const [form, setForm] = useState({ name: "", phone: "", service: "" });
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) e.target.classList.add("visible"); }),
      { threshold: 0.08 }
    );
    ref.current?.querySelectorAll(".reveal")?.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const services: string[] = [0,1,2,3,4,5,6,7,8,9,10,11].map((i) => {
    try { return t(`services.${i}`); } catch { return null; }
  }).filter(Boolean) as string[];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");
    try {
      const res = await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(form) });
      setStatus(res.ok ? "success" : "error");
    } catch { setStatus("error"); }
  };

  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) =>
    setForm((f) => ({ ...f, [k]: e.target.value }));

  return (
    <section id="form" ref={ref} className="relative overflow-hidden py-16"
      style={{ background: "linear-gradient(160deg, #0f2c54 0%, #1a4a7a 50%, #0f3a6e 100%)" }}>
      <div className="absolute inset-0 dot-grid opacity-20 pointer-events-none" />
      <div className="absolute top-[-80px] left-1/2 -translate-x-1/2 w-[600px] h-[200px] rounded-full pointer-events-none"
        style={{ background: "radial-gradient(ellipse, rgba(118,185,255,0.08) 0%, transparent 70%)" }} />

      <div className="max-w-3xl mx-auto px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="eyebrow reveal justify-center mb-4">{t("eyebrow")}</div>
          <h2 className="reveal reveal-delay-1 font-black text-white leading-tight"
            style={{ fontSize: "clamp(1.6rem, 3.5vw, 2.5rem)" }}>
            {t("title")}
          </h2>
        </div>

        {/* Form card */}
        <div className="reveal reveal-delay-2 rounded-2xl overflow-hidden"
          style={{ background: "white", boxShadow: "0 20px 60px rgba(0,0,0,0.3)" }}>
          {status === "success" ? (
            <div className="flex flex-col items-center justify-center text-center py-12 px-8">
              <div className="w-14 h-14 rounded-full flex items-center justify-center mb-4"
                style={{ background: "#EAF4FF" }}>
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#0f2c54" strokeWidth="2.5" strokeLinecap="round">
                  <path d="M20 6L9 17l-5-5"/>
                </svg>
              </div>
              <h3 className="font-black text-[#0F172A] text-xl mb-2">{t("success")}</h3>
              <p className="text-[#64748B] text-sm mb-6">Мы перезвоним в течение 15 минут</p>
              <button onClick={() => { setStatus("idle"); setForm({ name:"", phone:"", service:"" }); }}
                className="px-5 py-2 rounded-full text-sm font-semibold border-2 border-[#b0daff] text-[#0f2c54] hover:bg-[#EAF4FF] transition-colors">
                {t("submitAnother")}
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="p-8">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
                <div>
                  <label className="block text-xs font-bold text-[#64748B] mb-1.5 tracking-widest uppercase">{t("name")}</label>
                  <input type="text" required value={form.name} onChange={set("name")}
                    placeholder={t("namePlaceholder")} className="input-light" />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#64748B] mb-1.5 tracking-widest uppercase">{t("phone")}</label>
                  <input type="tel" required value={form.phone} onChange={set("phone")}
                    placeholder={t("phonePlaceholder")} className="input-light" />
                </div>
              </div>

              <div className="mb-5">
                <label className="block text-xs font-bold text-[#64748B] mb-1.5 tracking-widest uppercase">{t("service")}</label>
                <div className="relative">
                  <select value={form.service} onChange={set("service")} className="input-light cursor-pointer pr-10"
                    style={{ appearance: "none" }}>
                    <option value="" disabled>{t("servicePlaceholder")}</option>
                    {services.map((s) => <option key={s} value={s}>{s}</option>)}
                  </select>
                  <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-[#94A3B8]">
                    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M6 9l6 6 6-6"/></svg>
                  </div>
                </div>
              </div>

              {status === "error" && (
                <div className="mb-4 px-4 py-2.5 rounded-xl text-sm border"
                  style={{ background: "rgba(239,68,68,0.06)", borderColor: "rgba(239,68,68,0.2)", color: "#dc2626" }}>
                  {t("error")}
                </div>
              )}

              <button type="submit" disabled={status === "loading"}
                className="w-full py-3.5 rounded-xl font-black text-sm text-white transition-all duration-300 hover:opacity-90 disabled:opacity-50 flex items-center justify-center gap-2 active:scale-[0.99]"
                style={{ background: "linear-gradient(135deg, #0f2c54 0%, #1a4a7a 100%)", boxShadow: "0 4px 20px rgba(15,44,84,0.25)" }}>
                {status === "loading" ? (
                  <><svg className="animate-spin" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 12a9 9 0 11-6.219-8.56"/></svg>{t("submitting")}</>
                ) : (
                  <>{t("submit")}<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"><path d="M5 12h14M12 5l7 7-7 7"/></svg></>
                )}
              </button>
              <p className="text-center text-xs text-[#94A3B8] mt-3">{t("privacy")}</p>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
