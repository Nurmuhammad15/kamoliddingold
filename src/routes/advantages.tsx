import { createFileRoute } from "@tanstack/react-router";
import { PageShell } from "@/components/gold/site-shell";
import { Benefits } from "@/components/gold/benefits";
import { pageHead } from "@/lib/page-head";
export const Route = createFileRoute("/advantages")({
  head: () =>
    pageHead(
      "Afzalliklar",
      "Yuqori sifat, ishonchli xizmat va Telegram orqali qulay tanlov. Kamoliddin Gold afzalliklari bilan tanishing.",
    ),
  component: Advantages,
});
function Advantages() {
  return (
    <PageShell>
      <section className="site-container page-intro">
        <p className="eyebrow">Bizning qadriyatlarimiz</p>
        <h1>
          Go‘zallik bilan birga — <span className="gold-text">ishonch.</span>
        </h1>
        <p>
          Eng muhim tanlovlar e’tibor talab qiladi. Biz sizga nafaqat nafis taqinchoqlar, balki
          samimiy xizmat va qulay tajribani taqdim etamiz.
        </p>
      </section>
      <Benefits detail />
      <section className="site-container faq-section">
        <h2 data-reveal>Sizni qiziqtirgan savollar</h2>
        <details data-reveal>
          <summary>Katalogni qayerda ko‘rish mumkin?</summary>
          <p>
            Butun katalog faqat Kamoliddin Gold Telegram Mini App’da mavjud. Saytimizdagi Telegram
            tugmasi orqali unga o‘tishingiz mumkin.
          </p>
        </details>
        <details data-reveal>
          <summary>Saytda buyurtma berish mumkinmi?</summary>
          <p>
            Buyurtmalar faqat Telegram orqali amalga oshiriladi. Saytimiz brendimiz bilan tanishish
            va rasmiy katalogga o‘tish uchun yaratilgan.
          </p>
        </details>
        <details data-reveal>
          <summary>Taqinchoqlar qayerdan keltiriladi?</summary>
          <p>Kolleksiyamiz Italiya va Turkiyadan keltirilgan taqinchoqlardan iborat.</p>
        </details>
        <details data-reveal>
          <summary>Taqinchoq tanlashda maslahat olish mumkinmi?</summary>
          <p>
            Albatta. Telegram orqali biz bilan bog‘laning — tanlovingiz bo‘yicha savollaringizni
            yuborishingiz mumkin.
          </p>
        </details>
      </section>
    </PageShell>
  );
}
