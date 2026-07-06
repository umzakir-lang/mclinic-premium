import { Header } from "@/components/Header";
import { Gallery } from "@/components/Gallery";
import { HowWeWork } from "@/components/HowWeWork";
import { AboutClinic } from "@/components/AboutClinic";
import { Contacts } from "@/components/Contacts";
import { BookingModal } from "@/components/BookingModal";
import { Footer } from "@/components/Footer";

export const metadata = {
  title: "Контакты — M Clinic Астана",
  description: "Адрес, телефон и карта M Clinic в Астане. Запись на приём онлайн.",
};

export default async function KontaktyPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  return (
    <>
      <Header locale={locale} />
      <main className="pt-[68px]">
        <Gallery />
        <HowWeWork />
        <AboutClinic />
        <Contacts />
      </main>
      <Footer locale={locale} />
      <BookingModal />
    </>
  );
}
