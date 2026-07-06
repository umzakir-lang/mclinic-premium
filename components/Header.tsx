"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useTranslations } from "next-intl";

const LOCALES = [
  { code: "ru", label: "RU" },
  { code: "kk", label: "KZ" },
  { code: "en", label: "EN" },
];

export function Header({ locale }: { locale: string }) {
  const t = useTranslations("nav");
  const pathname = usePathname();
  const router = useRouter();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const switchLocale = (newLocale: string) => {
    const segments = pathname.split("/");
    segments[1] = newLocale;
    router.push(segments.join("/"));
  };

  const navItems = [
    { href: `/${locale}/uslugi`, label: t("services") },
    { href: `/${locale}/vrachi`, label: t("doctors") },
    { href: `/${locale}/blog`, label: t("blog") },
    { href: `/${locale}/kontakty`, label: t("contacts") },
  ];

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 bg-white transition-all duration-300 ${
          scrolled ? "shadow-[0_2px_20px_rgba(0,0,0,0.08)]" : "border-b border-[#E8EFF6]"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex items-center justify-between h-[68px]">

            {/* Logo */}
            <Link href={`/${locale}`} className="flex items-center gap-2.5 group shrink-0" onClick={() => setMenuOpen(false)}>
              <svg width="40" height="40" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
                <circle cx="50" cy="50" r="47" stroke="#0f2c54" strokeWidth="4"/>
                <circle cx="50" cy="50" r="33" stroke="#0f2c54" strokeWidth="3"/>
                <rect x="43" y="22" width="14" height="56" rx="7" fill="#0f2c54"/>
                <rect x="22" y="43" width="56" height="14" rx="7" fill="#0f2c54"/>
              </svg>
              <div>
                <div className="font-black text-[16px] text-[#0f2c54] tracking-[0.06em] leading-none uppercase">M Clinic</div>
                <div className="text-[8px] font-semibold tracking-[0.18em] text-[#76b9ff] leading-none mt-1 uppercase">Mukhtar Umarov</div>
              </div>
            </Link>

            {/* Desktop nav */}
            <nav className="hidden lg:flex items-center gap-0.5">
              {navItems.map((item, i) => {
                const isActive = pathname === item.href || pathname.startsWith(item.href + "/");
                return (
                  <Link
                    key={`${item.href}-${i}`}
                    href={item.href}
                    className="px-3.5 py-2 text-[13.5px] font-medium rounded-lg transition-all duration-200"
                    style={{
                      color: isActive ? "#0f2c54" : "#475569",
                      background: isActive ? "#EAF4FF" : "transparent",
                      fontWeight: isActive ? 700 : 500,
                    }}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </nav>

            {/* Right controls */}
            <div className="flex items-center gap-2 shrink-0">
              {/* Phone */}
              <a href="tel:+77012734859" className="hidden xl:flex items-center gap-1.5 text-[13px] font-semibold text-[#0f2c54] hover:text-[#1a3d6e] transition-colors">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.63 19.79 19.79 0 01.1 1.01 2 2 0 012 0h3a2 2 0 012 1.72 12.84 12.84 0 00.7 2.81 2 2 0 01-.45 2.11L6.09 7.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45 12.84 12.84 0 002.81.7A2 2 0 0122 14.92z"/>
                </svg>
                +7 (701) 273-48-59
              </a>

              {/* Language switcher */}
              <div className="hidden sm:flex items-center gap-0.5 rounded-lg border border-[#E2E8F0] p-0.5">
                {LOCALES.map((loc) => (
                  <button
                    key={loc.code}
                    onClick={() => switchLocale(loc.code)}
                    className={`px-2.5 py-1 text-[11px] font-bold rounded-md transition-all duration-200 ${
                      locale === loc.code
                        ? "bg-[#0f2c54] text-white"
                        : "text-[#94A3B8] hover:text-[#0f2c54]"
                    }`}
                  >
                    {loc.label}
                  </button>
                ))}
              </div>

              {/* CTA */}
              <button
                onClick={() => window.dispatchEvent(new CustomEvent("openBookingModal"))}
                className="hidden sm:inline-flex items-center gap-2 px-5 py-2.5 text-[13px] font-bold rounded-full text-white transition-all duration-200 hover:opacity-90 hover:shadow-lg"
                style={{ background: "#0f2c54" }}
              >
                {t("book")}
              </button>

              {/* Mobile hamburger */}
              <button
                onClick={() => setMenuOpen(!menuOpen)}
                className="lg:hidden flex flex-col justify-center items-center w-9 h-9 gap-1.5 rounded-lg hover:bg-[#EAF4FF] transition-all"
              >
                <span className={`block w-5 h-0.5 bg-[#0f2c54] rounded-full transition-all duration-300 ${menuOpen ? "rotate-45 translate-y-2" : ""}`} />
                <span className={`block w-5 h-0.5 bg-[#0f2c54] rounded-full transition-all duration-300 ${menuOpen ? "opacity-0" : ""}`} />
                <span className={`block w-5 h-0.5 bg-[#0f2c54] rounded-full transition-all duration-300 ${menuOpen ? "-rotate-45 -translate-y-2" : ""}`} />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile menu */}
      <div className={`fixed inset-0 z-40 lg:hidden transition-all duration-300 ${menuOpen ? "pointer-events-auto" : "pointer-events-none"}`}>
        <div
          className={`absolute inset-0 bg-black/30 transition-opacity duration-300 ${menuOpen ? "opacity-100" : "opacity-0"}`}
          onClick={() => setMenuOpen(false)}
        />
        <div className={`absolute top-0 left-0 right-0 bg-white border-b border-[#E2E8F0] shadow-xl transition-transform duration-300 ${menuOpen ? "translate-y-0" : "-translate-y-full"}`}>
          <div className="p-6 pt-[80px] space-y-1">
            {navItems.map((item, i) => {
              const isActive = pathname === item.href || pathname.startsWith(item.href + "/");
              return (
                <Link
                  key={`${item.href}-${i}`}
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className="flex items-center px-4 py-3 text-base rounded-xl transition-all"
                  style={{
                    color: isActive ? "#0f2c54" : "#475569",
                    background: isActive ? "#EAF4FF" : "transparent",
                    fontWeight: isActive ? 700 : 500,
                  }}
                >
                  {item.label}
                </Link>
              );
            })}
            <div className="flex items-center justify-between pt-4 mt-2 border-t border-[#E2E8F0]">
              <a href="tel:+77012734859" className="text-sm font-semibold text-[#0f2c54]">+7 (701) 273-48-59</a>
              <div className="flex items-center gap-0.5 rounded-lg border border-[#E2E8F0] p-0.5">
                {LOCALES.map((loc) => (
                  <button key={loc.code} onClick={() => { switchLocale(loc.code); setMenuOpen(false); }}
                    className={`px-2.5 py-1 text-[11px] font-bold rounded-md transition-all ${locale === loc.code ? "bg-[#0f2c54] text-white" : "text-[#94A3B8]"}`}>
                    {loc.label}
                  </button>
                ))}
              </div>
            </div>
            <button onClick={() => { setMenuOpen(false); window.dispatchEvent(new CustomEvent("openBookingModal")); }}
              className="block w-full mt-3 px-6 py-3 text-center text-sm font-bold rounded-full text-white"
              style={{ background: "#0f2c54" }}>
              {t("book")}
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
