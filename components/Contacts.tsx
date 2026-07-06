"use client";

import { useTranslations } from "next-intl";
import { useEffect, useRef } from "react";

export function Contacts() {
  const t = useTranslations("contacts");
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) e.target.classList.add("visible"); }),
      { threshold: 0.08 }
    );
    ref.current?.querySelectorAll(".reveal")?.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const contactItems = [
    {
      icon: (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
          <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/><circle cx="12" cy="10" r="3"/>
        </svg>
      ),
      label: t("addressLabel"),
      value: t("address"),
      href: `https://2gis.kz/astana/search/${encodeURIComponent(t("address"))}`,
      hrefLabel: t("mapLink"),
    },
    {
      icon: (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
          <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.63 19.79 19.79 0 01.1 1.01 2 2 0 012 0h3a2 2 0 012 1.72 12.84 12.84 0 00.7 2.81 2 2 0 01-.45 2.11L6.09 7.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45 12.84 12.84 0 002.81.7A2 2 0 0122 14.92z"/>
        </svg>
      ),
      label: t("phoneLabel"),
      value: t("phone"),
      href: "tel:+77012734859",
      hrefLabel: t("callLabel"),
    },
    {
      icon: (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
          <rect x="2" y="4" width="20" height="16" rx="2"/>
          <path d="M22 7l-10 7L2 7"/>
        </svg>
      ),
      label: t("emailLabel"),
      value: t("email"),
      href: `mailto:${t("email")}`,
      hrefLabel: t("writeLabel"),
    },
    {
      icon: (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
          <circle cx="12" cy="12" r="10"/>
          <polyline points="12 6 12 12 16 14"/>
        </svg>
      ),
      label: t("hoursLabel"),
      value: t("hours"),
      href: null,
      hrefLabel: null,
    },
  ];

  return (
    <section id="contacts" ref={ref} className="py-0 relative overflow-hidden"
      style={{ background: "#f4f8ff" }}>
      <div className="section-divider absolute top-0 left-0 right-0" />

      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2">

          {/* Left: info panel */}
          <div className="px-10 py-20 lg:py-24">
            <div className="eyebrow-dark reveal mb-5">{t("eyebrow")}</div>
            <h2 className="reveal reveal-delay-1 font-black text-[#0f2c54] leading-tight mb-10"
              style={{ fontSize: "clamp(1.8rem, 3.5vw, 2.8rem)" }}>
              {t("title")}
            </h2>

            {/* Contact items */}
            <div className="space-y-5 mb-10">
              {contactItems.map((item, i) => (
                <div key={i} className={`reveal reveal-delay-${i + 2} flex items-start gap-4`}>
                  <div className="flex items-center justify-center w-10 h-10 rounded-xl flex-shrink-0"
                    style={{ background: "#EAF4FF", color: "#0f2c54" }}>
                    {item.icon}
                  </div>
                  <div>
                    <div className="text-[10px] font-bold tracking-[0.14em] uppercase mb-0.5"
                      style={{ color: "#94A3B8" }}>
                      {item.label}
                    </div>
                    <div className="font-semibold text-sm text-[#0f172a] mb-0.5">{item.value}</div>
                    {item.href && (
                      <a href={item.href} target={item.href.startsWith("http") ? "_blank" : undefined}
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-xs font-medium text-[#0f2c54] transition-opacity hover:opacity-60">
                        {item.hrefLabel}
                        <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
                      </a>
                    )}
                  </div>
                </div>
              ))}
            </div>

          </div>

          {/* Right: Map */}
          <div className="reveal min-h-[420px] lg:min-h-0">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2504.1!2d71.41827!3d51.17056!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x424585a72e3a89ab%3A0x38a04c1e1c4dbf4a!2z0YPQuy4g0KIu0KDRi9GB0LrRg9C70L7QstCwIDUvMiwg0JDRgdGC0LDQvdCw!5e0!3m2!1sru!2skz!4v1700000000000"
              width="100%"
              height="100%"
              style={{ border: 0, display: "block", minHeight: 420 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="M Clinic на карте"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
