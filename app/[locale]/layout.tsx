import type { Metadata } from "next";
import { Onest, DM_Sans } from "next/font/google";
import { NextIntlClientProvider } from "next-intl";
import { getMessages } from "next-intl/server";
import { routing } from "@/i18n/routing";
import { Analytics } from "@/components/Analytics";
import "../globals.css";

const onest = Onest({
  subsets: ["latin", "cyrillic"],
  weight: ["300", "400", "500", "600", "700", "800", "900"],
  variable: "--font-onest",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-dm-sans",
  display: "swap",
});

const BASE_URL = "https://mclinic.kz";

export const metadata: Metadata = {
  metadataBase: new URL(BASE_URL),
  title: {
    default: "M Clinic — Интегративная медицина · Астана",
    template: "%s | M Clinic Астана",
  },
  description:
    "M Clinic — клиника интегративной и доказательной медицины в Астане. Чекап, Anti-age, кардиология, ЛОР, педиатрия, УЗИ. Запись онлайн.",
  keywords: ["клиника Астана", "врач Астана", "ЛОР Астана", "педиатр Астана", "кардиолог Астана", "УЗИ Астана", "интегративная медицина"],
  openGraph: {
    type: "website",
    siteName: "M Clinic",
    title: "M Clinic — Интегративная медицина · Астана",
    description: "Клиника доказательной медицины в Астане. ЛОР, педиатрия, кардиология, УЗИ, IV-терапия. Запись онлайн.",
    locale: "ru_KZ",
    url: BASE_URL,
    images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: "M Clinic Астана" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "M Clinic — Интегративная медицина · Астана",
    description: "Клиника доказательной медицины в Астане.",
    images: ["/og-image.jpg"],
  },
  alternates: {
    canonical: BASE_URL,
    languages: {
      "ru-KZ": `${BASE_URL}/ru`,
      "kk-KZ": `${BASE_URL}/kk`,
      "en-US": `${BASE_URL}/en`,
    },
  },
  robots: { index: true, follow: true },
};

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const messages = await getMessages();

  return (
    <html lang={locale} className={`${onest.variable} ${dmSans.variable}`}>
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
      </head>
      <body className="bg-white text-[#0F172A] antialiased overflow-x-hidden">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "MedicalClinic",
              name: "M Clinic",
              description: "Клиника интегративной и доказательной медицины в Астане",
              url: "https://mclinic.kz",
              telephone: "+77012734859",
              email: "info@mclinic.kz",
              address: {
                "@type": "PostalAddress",
                streetAddress: "ул. Сыганак 14/1",
                addressLocality: "Астана",
                addressCountry: "KZ",
              },
              geo: {
                "@type": "GeoCoordinates",
                latitude: 51.1282,
                longitude: 71.4306,
              },
              openingHoursSpecification: {
                "@type": "OpeningHoursSpecification",
                dayOfWeek: ["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday","Sunday"],
                opens: "08:00",
                closes: "20:00",
              },
              medicalSpecialty: ["Cardiology","Otolaryngology","Pediatrics","Neurology","Endocrinology"],
              priceRange: "₸₸",
              image: "https://mclinic.kz/og-image.jpg",
              aggregateRating: {
                "@type": "AggregateRating",
                ratingValue: "5.0",
                reviewCount: "54",
                bestRating: "5",
              },
            }),
          }}
        />
        <Analytics />
        <NextIntlClientProvider messages={messages}>
          {children}
          {/* WhatsApp floating button */}
          <a
            href="https://wa.me/77012734859"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="WhatsApp"
            className="fixed bottom-6 right-6 z-50 flex items-center justify-center w-14 h-14 rounded-full shadow-2xl transition-transform hover:scale-110 group"
            style={{ background: "linear-gradient(135deg, #25D366, #128C7E)" }}
          >
            <svg width="26" height="26" viewBox="0 0 24 24" fill="white">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
            </svg>
          </a>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
