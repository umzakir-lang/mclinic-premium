import { Header } from "@/components/Header";
import { Blog } from "@/components/Blog";
import { BookingModal } from "@/components/BookingModal";
import { Footer } from "@/components/Footer";

export const metadata = {
  title: "Блог — M Clinic Астана",
  description: "Статьи о здоровье, профилактике и интегративной медицине от врачей M Clinic.",
};

export default async function BlogPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  return (
    <>
      <Header locale={locale} />
      <main className="pt-[68px]">
        <Blog />
      </main>
      <Footer locale={locale} />
      <BookingModal />
    </>
  );
}
