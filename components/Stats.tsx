"use client";

import { useTranslations } from "next-intl";
import { useEffect, useRef, useState } from "react";

function useCountUp(target: number, duration: number, start: boolean) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!start) return;
    let startTime: number | null = null;
    const step = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.floor(eased * target));
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [start, target, duration]);
  return count;
}

function StatItem({ value, suffix, label, delay, start, icon }: {
  value: number; suffix: string; label: string; delay: number; start: boolean; icon: string;
}) {
  const count = useCountUp(value, 1800, start);
  return (
    <div className="text-center reveal group" style={{ transitionDelay: `${delay}ms` }}>
      <div className="text-3xl mb-3 group-hover:scale-110 transition-transform duration-200">{icon}</div>
      <div className="font-black text-[#0f2c54] leading-none mb-2"
        style={{ fontSize: "clamp(2.2rem, 4vw, 3.2rem)" }}>
        {count.toLocaleString()}{suffix}
      </div>
      <div className="text-[#64748B] text-sm font-medium max-w-[140px] mx-auto leading-snug">{label}</div>
    </div>
  );
}

export function Stats() {
  const t = useTranslations("stats");
  const ref = useRef<HTMLDivElement>(null);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) { setStarted(true); e.target.classList.add("visible"); }
        });
      },
      { threshold: 0.2 }
    );
    ref.current?.querySelectorAll(".reveal")?.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const items = [0, 1, 2, 3].map((i) => ({
    value: parseInt(t(`items.${i}.value`), 10),
    suffix: t(`items.${i}.suffix`),
    label: t(`items.${i}.label`),
  }));

  const ICONS = ["🏥", "⭐", "🩺", "💙"];

  return (
    <section id="results" ref={ref} className="py-20 relative bg-[#f8fbff]">
      <div className="absolute top-0 left-0 right-0 h-px" style={{ background: "linear-gradient(90deg, transparent, #b0daff, transparent)" }} />
      <div className="absolute bottom-0 left-0 right-0 h-px" style={{ background: "linear-gradient(90deg, transparent, #b0daff, transparent)" }} />

      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 mb-4 text-xs font-bold tracking-widest uppercase text-[#76b9ff]">
            <span className="block w-5 h-px bg-[#76b9ff]" />
            {t("eyebrow")}
          </div>
          <h2 className="reveal font-black text-[#0F172A]" style={{ fontSize: "clamp(1.8rem, 3.5vw, 2.6rem)" }}>
            {t("title")}
          </h2>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          {items.map((item, i) => (
            <StatItem key={i} value={item.value} suffix={item.suffix} label={item.label}
              delay={i * 100} start={started} icon={ICONS[i]} />
          ))}
        </div>
      </div>
    </section>
  );
}
