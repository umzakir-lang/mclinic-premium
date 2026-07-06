import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Approach } from "@/components/Approach";
import { Checkups } from "@/components/Checkups";
import { Stats } from "@/components/Stats";
import { Reviews } from "@/components/Reviews";
import { BookingModal } from "@/components/BookingModal";
import { Footer } from "@/components/Footer";

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  return (
    <>
      <Header locale={locale} />
      <main>
        <Hero locale={locale} />
        <Approach />
        <Checkups />
        <Stats />
        <Reviews />
      </main>
      <Footer locale={locale} />
      <BookingModal />
    </>
  );
}
