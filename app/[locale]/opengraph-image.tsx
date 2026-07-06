import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "M Clinic — Интегративная медицина · Астана";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OgImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: 1200,
          height: 630,
          display: "flex",
          flexDirection: "column",
          background: "linear-gradient(135deg, #0a1e35 0%, #0f2c54 50%, #163d72 100%)",
          position: "relative",
          overflow: "hidden",
        }}
      >
        {/* Background decorative circles */}
        <div style={{
          position: "absolute", top: -120, right: -120,
          width: 500, height: 500, borderRadius: "50%",
          background: "rgba(118,185,255,0.08)", display: "flex",
        }} />
        <div style={{
          position: "absolute", bottom: -80, left: -80,
          width: 350, height: 350, borderRadius: "50%",
          background: "rgba(118,185,255,0.06)", display: "flex",
        }} />

        {/* Grid lines */}
        <div style={{
          position: "absolute", inset: 0,
          backgroundImage: "linear-gradient(rgba(118,185,255,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(118,185,255,0.04) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
          display: "flex",
        }} />

        {/* Top accent line */}
        <div style={{
          position: "absolute", top: 0, left: 0, right: 0, height: 4,
          background: "linear-gradient(90deg, transparent, #76b9ff, transparent)",
          display: "flex",
        }} />

        {/* Main content */}
        <div style={{
          display: "flex", flexDirection: "column",
          padding: "60px 80px", flex: 1, justifyContent: "space-between",
        }}>

          {/* Logo row */}
          <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
            {/* Logo icon */}
            <div style={{
              width: 64, height: 64, borderRadius: "50%",
              border: "3px solid #76b9ff",
              display: "flex", alignItems: "center", justifyContent: "center",
              background: "rgba(118,185,255,0.1)",
            }}>
              <div style={{
                display: "flex", position: "relative",
                width: 32, height: 32, alignItems: "center", justifyContent: "center",
              }}>
                {/* Plus sign */}
                <div style={{ position: "absolute", width: 32, height: 6, background: "#76b9ff", borderRadius: 3, display: "flex" }} />
                <div style={{ position: "absolute", width: 6, height: 32, background: "#76b9ff", borderRadius: 3, display: "flex" }} />
              </div>
            </div>
            <div style={{ display: "flex", flexDirection: "column" }}>
              <span style={{ fontSize: 28, fontWeight: 900, color: "white", letterSpacing: "0.08em" }}>M CLINIC</span>
              <span style={{ fontSize: 11, color: "rgba(118,185,255,0.7)", letterSpacing: "0.2em", marginTop: 2 }}>MUKHTAR UMAROV</span>
            </div>

            {/* Badge */}
            <div style={{
              marginLeft: "auto",
              background: "rgba(118,185,255,0.15)",
              border: "1px solid rgba(118,185,255,0.3)",
              borderRadius: 40, padding: "8px 20px",
              display: "flex", alignItems: "center", gap: 8,
            }}>
              <div style={{ width: 8, height: 8, borderRadius: "50%", background: "#76b9ff", display: "flex" }} />
              <span style={{ color: "#76b9ff", fontSize: 14, fontWeight: 700 }}>Астана · Казахстан</span>
            </div>
          </div>

          {/* Main headline */}
          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            <div style={{
              display: "flex", alignItems: "center", gap: 12,
              background: "rgba(118,185,255,0.1)", borderRadius: 8,
              padding: "8px 16px", width: "fit-content",
            }}>
              <div style={{ width: 6, height: 6, borderRadius: "50%", background: "#76b9ff", display: "flex" }} />
              <span style={{ color: "#76b9ff", fontSize: 14, fontWeight: 700, letterSpacing: "0.12em" }}>
                ИНТЕГРАТИВНАЯ МЕДИЦИНА
              </span>
            </div>

            <div style={{ display: "flex", flexDirection: "column" }}>
              <span style={{
                fontSize: 64, fontWeight: 900, color: "white",
                lineHeight: 1.05, letterSpacing: "-0.02em",
              }}>
                Лечим причину,
              </span>
              <span style={{
                fontSize: 64, fontWeight: 900,
                lineHeight: 1.05, letterSpacing: "-0.02em",
                color: "#76b9ff",
              }}>
                не симптом
              </span>
            </div>
          </div>

          {/* Bottom row — specialties + rating */}
          <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between" }}>

            {/* Specialties */}
            <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
              {["ЛОР", "Педиатрия", "Кардиология", "УЗИ", "IV-терапия", "Генетика"].map((s) => (
                <div key={s} style={{
                  background: "rgba(255,255,255,0.08)",
                  border: "1px solid rgba(255,255,255,0.12)",
                  borderRadius: 24, padding: "6px 16px",
                  color: "rgba(255,255,255,0.8)", fontSize: 14, fontWeight: 600,
                  display: "flex",
                }}>
                  {s}
                </div>
              ))}
            </div>

            {/* Rating */}
            <div style={{
              display: "flex", flexDirection: "column", alignItems: "flex-end", gap: 4,
            }}>
              <div style={{ display: "flex", gap: 4 }}>
                {[1,2,3,4,5].map((i) => (
                  <div key={i} style={{ width: 20, height: 20, display: "flex" }}>
                    <svg viewBox="0 0 24 24" width="20" height="20">
                      <path fill="#76b9ff" d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                    </svg>
                  </div>
                ))}
              </div>
              <span style={{ color: "white", fontSize: 28, fontWeight: 900 }}>5.0</span>
              <span style={{ color: "rgba(255,255,255,0.45)", fontSize: 12 }}>54+ отзывов · 2GIS & Google</span>
            </div>
          </div>
        </div>

        {/* Bottom accent line */}
        <div style={{
          height: 4,
          background: "linear-gradient(90deg, #76b9ff, rgba(118,185,255,0.3), transparent)",
          display: "flex",
        }} />
      </div>
    ),
    { ...size }
  );
}
