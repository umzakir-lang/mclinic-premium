import { Header } from "@/components/Header";
import { Doctors } from "@/components/Doctors";
import { BookingModal } from "@/components/BookingModal";
import { Footer } from "@/components/Footer";

export const metadata = {
  title: "Врачи — M Clinic Астана",
  description: "Команда специалистов M Clinic: кардиологи, ЛОР-врачи, педиатры, неврологи, эндокринологи. Запись онлайн.",
};

export default async function VrachiPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  return (
    <>
      <Header locale={locale} />
      <main className="pt-[68px]">
        <Doctors />
      </main>
      <Footer locale={locale} />
      <BookingModal />
    </>
  );
}
