"use client";

import Link from "next/link";
import { useTranslations } from "next-intl";

export function Footer({ locale }: { locale: string }) {
  const t = useTranslations("footer");

  const links = [
    { href: `/${locale}`,          label: t("links.approach") },
    { href: `/${locale}/uslugi`,   label: t("links.services") },
    { href: `/${locale}/uslugi`,   label: t("links.prices") },
    { href: `/${locale}/vrachi`,   label: t("links.doctors") },
    { href: `/${locale}/blog`,     label: t("links.blog") },
    { href: `/${locale}/kontakty`, label: t("links.contacts") },
  ];

  return (
    <footer className="relative overflow-hidden"
      style={{ background: "linear-gradient(160deg, #0f2c54 0%, #163d72 50%, #0f2c54 100%)" }}>
      {/* Top separator */}
      <div className="absolute top-0 left-0 right-0 h-px"
        style={{ background: "linear-gradient(90deg, transparent, rgba(118,185,255,0.3), transparent)" }} />

      {/* Subtle watermark */}
      <div className="absolute right-[-40px] bottom-[-40px] pointer-events-none opacity-[0.06]">
        <svg width="280" height="280" viewBox="0 0 100 100" fill="none">
          <circle cx="50" cy="50" r="47" stroke="white" strokeWidth="2"/>
          <circle cx="50" cy="50" r="36" stroke="white" strokeWidth="1.2"/>
          <rect x="43" y="20" width="14" height="60" rx="5" fill="white"/>
          <rect x="20" y="43" width="60" height="14" rx="5" fill="white"/>
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        {/* Main grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 py-14">

          {/* Brand */}
          <div className="md:col-span-4">
            <Link href={`/${locale}`} className="inline-flex items-center gap-3 mb-5 group">
              <svg width="38" height="38" viewBox="0 0 100 100" fill="none">
                <circle cx="50" cy="50" r="47" stroke="#76b9ff" strokeWidth="3"/>
                <circle cx="50" cy="50" r="33" stroke="#76b9ff" strokeWidth="2"/>
                <rect x="43" y="22" width="14" height="56" rx="7" fill="#76b9ff"/>
                <rect x="22" y="43" width="56" height="14" rx="7" fill="#76b9ff"/>
              </svg>
              <div>
                <div className="font-black text-white tracking-[0.08em] leading-none uppercase">M Clinic</div>
                <div className="text-[9px] font-medium tracking-[0.2em] leading-none mt-1.5 uppercase"
                  style={{ color: "rgba(118,185,255,0.7)" }}>
                  Mukhtar Umarov
                </div>
              </div>
            </Link>
            <p className="text-sm leading-relaxed mb-7 max-w-xs"
              style={{ color: "rgba(255,255,255,0.55)" }}>
              {t("tagline")}
            </p>
            <div className="flex items-center gap-2">
              <a href="https://instagram.com/mclinic.kz" target="_blank" rel="noopener noreferrer"
                className="w-9 h-9 rounded-lg flex items-center justify-center transition-all duration-200 hover:bg-white/15"
                style={{ background: "rgba(255,255,255,0.1)", color: "rgba(176,218,255,0.9)" }}>
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <rect x="2" y="2" width="20" height="20" rx="5"/>
                  <circle cx="12" cy="12" r="4"/>
                  <circle cx="17.5" cy="6.5" r="1" fill="currentColor"/>
                </svg>
              </a>
              <a href="https://wa.me/77012734859" target="_blank" rel="noopener noreferrer"
                className="w-9 h-9 rounded-lg flex items-center justify-center transition-all duration-200 hover:bg-white/15"
                style={{ background: "rgba(255,255,255,0.1)", color: "rgba(176,218,255,0.9)" }}>
                <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                </svg>
              </a>
              <a href="tel:+77012734859"
                className="w-9 h-9 rounded-lg flex items-center justify-center transition-all duration-200 hover:bg-white/15"
                style={{ background: "rgba(255,255,255,0.1)", color: "rgba(176,218,255,0.9)" }}>
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                  <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.63 19.79 19.79 0 01.1 1.01 2 2 0 012 0h3a2 2 0 012 1.72 12.84 12.84 0 00.7 2.81 2 2 0 01-.45 2.11L6.09 7.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45 12.84 12.84 0 002.81.7A2 2 0 0122 14.92z"/>
                </svg>
              </a>
            </div>
          </div>

          {/* Navigation */}
          <div className="md:col-span-3">
            <div className="text-[10px] font-bold tracking-[0.18em] uppercase mb-5"
              style={{ color: "rgba(118,185,255,0.5)" }}>
              {t("navTitle")}
            </div>
            <ul className="space-y-2.5">
              {links.map((link, i) => (
                <li key={`${link.href}-${i}`}>
                  <Link href={link.href}
                    className="text-sm font-medium inline-flex items-center gap-2 group transition-all duration-200"
                    style={{ color: "rgba(255,255,255,0.6)" }}
                    onMouseEnter={(e) => { (e.currentTarget as HTMLAnchorElement).style.color = "white"; }}
                    onMouseLeave={(e) => { (e.currentTarget as HTMLAnchorElement).style.color = "rgba(255,255,255,0.6)"; }}>
                    <span className="w-3 h-px transition-all duration-200 group-hover:w-5"
                      style={{ background: "rgba(118,185,255,0.4)" }} />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Booking CTA */}
          <div className="md:col-span-5">
            <div className="text-[10px] font-bold tracking-[0.18em] uppercase mb-5"
              style={{ color: "rgba(118,185,255,0.5)" }}>
              {t("bookingTitle")}
            </div>
            <div className="p-5 rounded-2xl"
              style={{ background: "rgba(255,255,255,0.06)", border: "1px solid rgba(118,185,255,0.15)" }}>
              <p className="text-white font-semibold text-sm mb-1">{t("bookingCta")}</p>
              <a href="tel:+77012734859"
                className="text-xl font-black mb-4 inline-block"
                style={{ color: "#76b9ff" }}>
                +7 (701) 273-48-59
              </a>
              <div className="flex items-center gap-2 mb-4">
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" style={{ color: "rgba(118,185,255,0.6)" }}>
                  <circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>
                </svg>
                <span className="text-xs" style={{ color: "rgba(255,255,255,0.45)" }}>Пн–Вс: 8:00–20:00</span>
              </div>
              <button onClick={() => window.dispatchEvent(new CustomEvent("openBookingModal"))}
                className="inline-flex items-center justify-center w-full gap-2 py-3 rounded-xl font-bold text-sm text-white transition-all duration-300 hover:opacity-90"
                style={{ background: "rgba(255,255,255,0.15)", border: "1px solid rgba(255,255,255,0.2)" }}>
                {t("bookingOnline")}
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
                  <path d="M5 12h14M12 5l7 7-7 7"/>
                </svg>
              </button>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 py-5"
          style={{ borderTop: "1px solid rgba(255,255,255,0.1)" }}>
          <p className="text-xs" style={{ color: "rgba(255,255,255,0.3)" }}>{t("rights")}</p>
          <p className="text-xs" style={{ color: "rgba(255,255,255,0.3)" }}>
            {t("address")} · <a href="mailto:info@mclinic.kz" className="hover:text-white transition-colors">info@mclinic.kz</a>
          </p>
        </div>
      </div>
    </footer>
  );
}
