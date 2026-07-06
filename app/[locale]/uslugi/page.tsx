import { Header } from "@/components/Header";
import { Services } from "@/components/Services";
import { BookingModal } from "@/components/BookingModal";
import { Footer } from "@/components/Footer";

export const metadata = {
  title: "Услуги и цены — M Clinic Астана",
  description: "Кардиология, ЛОР, педиатрия, УЗИ, IV-терапия и другие услуги M Clinic в Астане. Прайс-лист и запись онлайн.",
};

export default async function UslugiPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  return (
    <>
      <Header locale={locale} />
      <main className="pt-[68px]">
        <Services />
      </main>
      <Footer locale={locale} />
      <BookingModal />
    </>
  );
}
