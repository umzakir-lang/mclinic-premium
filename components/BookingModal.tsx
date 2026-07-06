"use client";

import { useEffect, useRef, useState } from "react";
import { useTranslations } from "next-intl";

export function BookingModal() {
  const t = useTranslations("form");
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({ name: "", phone: "", service: "" });
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const overlayRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handler = () => setOpen(true);
    window.addEventListener("openBookingModal", handler);
    return () => window.removeEventListener("openBookingModal", handler);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") close(); };
    if (open) {
      document.addEventListener("keydown", onKey);
      document.body.style.overflow = "hidden";
    }
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  const close = () => {
    setOpen(false);
    setTimeout(() => { setStatus("idle"); setForm({ name: "", phone: "", service: "" }); }, 300);
  };

  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) =>
    setForm((f) => ({ ...f, [k]: e.target.value }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      setStatus(res.ok ? "success" : "error");
    } catch { setStatus("error"); }
  };

  const services: string[] = [0,1,2,3,4,5,6,7,8,9,10,11].map((i) => {
    try { return t(`services.${i}`); } catch { return null; }
  }).filter(Boolean) as string[];

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[999] flex items-center justify-center p-4"
      style={{ animation: "fadeIn 0.2s ease" }}>
      {/* Backdrop */}
      <div ref={overlayRef} className="absolute inset-0 cursor-pointer"
        style={{ background: "rgba(10,20,40,0.6)", backdropFilter: "blur(4px)" }}
        onClick={close} />

      {/* Card */}
      <div className="relative w-full max-w-md rounded-3xl overflow-hidden shadow-2xl z-10"
        style={{ background: "white", animation: "slideUp 0.25s cubic-bezier(0.22,1,0.36,1)" }}>

        {/* Header bar */}
        <div className="flex items-center justify-between px-7 py-5"
          style={{ background: "linear-gradient(135deg, #0f2c54 0%, #1a4a7a 100%)" }}>
          <div>
            <div className="text-white font-black text-lg leading-tight">{t("title")}</div>
            <div className="text-[13px] mt-0.5" style={{ color: "rgba(176,218,255,0.75)" }}>
              Перезвоним в течение 15 минут
            </div>
          </div>
          <button onClick={close}
            className="flex items-center justify-center w-8 h-8 rounded-full transition-colors hover:bg-white/15"
            style={{ color: "rgba(255,255,255,0.7)" }}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
              <path d="M18 6L6 18M6 6l12 12"/>
            </svg>
          </button>
        </div>

        {/* Body */}
        {status === "success" ? (
          <div className="flex flex-col items-center text-center px-8 py-10">
            <div className="w-16 h-16 rounded-full flex items-center justify-center mb-4"
              style={{ background: "#EAF4FF" }}>
              <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="#0f2c54" strokeWidth="2.5" strokeLinecap="round">
                <path d="M20 6L9 17l-5-5"/>
              </svg>
            </div>
            <div className="font-black text-[#0f172a] text-xl mb-2">{t("success")}</div>
            <p className="text-[#64748B] text-sm mb-6">Мы перезвоним в течение 15 минут в рабочее время</p>
            <button onClick={close}
              className="px-6 py-2.5 rounded-full text-sm font-bold text-white"
              style={{ background: "#0f2c54" }}>
              Закрыть
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="px-7 py-6 space-y-4">
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-[10px] font-bold text-[#94A3B8] mb-1.5 tracking-widest uppercase">{t("name")}</label>
                <input type="text" required value={form.name} onChange={set("name")}
                  placeholder={t("namePlaceholder")} className="input-light" />
              </div>
              <div>
                <label className="block text-[10px] font-bold text-[#94A3B8] mb-1.5 tracking-widest uppercase">{t("phone")}</label>
                <input type="tel" required value={form.phone} onChange={set("phone")}
                  placeholder={t("phonePlaceholder")} className="input-light" />
              </div>
            </div>

            <div>
              <label className="block text-[10px] font-bold text-[#94A3B8] mb-1.5 tracking-widest uppercase">{t("service")}</label>
              <div className="relative">
                <select value={form.service} onChange={set("service")}
                  className="input-light cursor-pointer pr-10" style={{ appearance: "none" }}>
                  <option value="" disabled>{t("servicePlaceholder")}</option>
                  {services.map((s) => <option key={s} value={s}>{s}</option>)}
                </select>
                <div className="absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none text-[#94A3B8]">
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M6 9l6 6 6-6"/></svg>
                </div>
              </div>
            </div>

            {status === "error" && (
              <div className="px-4 py-2.5 rounded-xl text-sm border"
                style={{ background: "rgba(239,68,68,0.06)", borderColor: "rgba(239,68,68,0.2)", color: "#dc2626" }}>
                {t("error")}
              </div>
            )}

            <button type="submit" disabled={status === "loading"}
              className="w-full py-3.5 rounded-xl font-black text-sm text-white transition-all duration-200 hover:opacity-90 disabled:opacity-50 flex items-center justify-center gap-2"
              style={{ background: "linear-gradient(135deg, #0f2c54 0%, #1a4a7a 100%)", boxShadow: "0 4px 20px rgba(15,44,84,0.25)" }}>
              {status === "loading"
                ? <><svg className="animate-spin" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 12a9 9 0 11-6.219-8.56"/></svg>{t("submitting")}</>
                : <>{t("submit")}<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"><path d="M5 12h14M12 5l7 7-7 7"/></svg></>
              }
            </button>
            <p className="text-center text-[11px] text-[#CBD5E1]">{t("privacy")}</p>
          </form>
        )}
      </div>
    </div>
  );
}
