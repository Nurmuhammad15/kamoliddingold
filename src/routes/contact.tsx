import { createFileRoute } from "@tanstack/react-router";
import { PageShell } from "@/components/gold/site-shell";
import { TELEGRAM_CATALOG_URL, TelegramLink } from "@/components/gold/telegram-link";
import { pageHead } from "@/lib/page-head";
export const Route = createFileRoute("/contact")({
  head: () =>
    pageHead(
      "Biz bilan bog‘laning",
      "Kamoliddin Gold bilan Telegram orqali bog‘laning. Taqinchoqlar, katalog va tanlov bo‘yicha savollaringizga javob oling.",
    ),
  component: Contact,
});
function Contact() {
  return (
    <PageShell>
      <section className="site-container page-intro">
        <p className="eyebrow">Aloqa</p>
        <h1>
          Sizga doimo <span className="gold-text">yaqinmiz.</span>
        </h1>
        <p>
          Taqinchoq tanlash, kolleksiyamiz bilan tanishish yoki savol berish — biz bilan Telegram
          orqali bog‘laning.
        </p>
      </section>
      <section className="site-container contact-layout">
        <div className="contact-block" data-reveal>
          <h2>Shaxsiy maslahat</h2>
          <p>
            Sizga mos taqinchoqni topishga yordam beramiz. Savollaringizni rasmiy Telegram
            sahifamizga yuboring.
          </p>
          <TelegramLink compact>Telegram’da bog‘lanish</TelegramLink>
        </div>
        <div className="contact-block" data-reveal>
          <h2>Butun kolleksiya</h2>
          <p>
            Nafis uzuklar, marjonlar va bilaguzuklar. Katalog va buyurtmalar faqat Telegram Mini App
            orqali.
          </p>
          <TelegramLink href={TELEGRAM_CATALOG_URL}>Katalogni ochish</TelegramLink>
        </div>
      </section>
    </PageShell>
  );
}
