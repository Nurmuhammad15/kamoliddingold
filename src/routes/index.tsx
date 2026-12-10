import { createFileRoute } from "@tanstack/react-router";
import { PageShell } from "@/components/gold/site-shell";
import { TelegramLink } from "@/components/gold/telegram-link";
import { TrustStrip } from "@/components/gold/benefits";
import { GoldWorld } from "@/components/gold/gold-world";
import { pageHead } from "@/lib/page-head";
import hero from "@/assets/rings-hero.png.asset.json";
export const Route = createFileRoute("/")({
  ssr: false,
  head: () =>
    pageHead(
      "Nafis taqinchoqlar olami",
      "Italiya va Turkiyadan keltirilgan nafis oltin taqinchoqlar. Kamoliddin Gold kolleksiyasi faqat Telegram Mini App’da.",
    ),
  component: Index,
});
function Index() {
  return (
    <PageShell>
      <section className="hero">
        <img
          src={hero.url}
          alt="Qora ipak ustidagi olmosli nafis oltin uzuklar"
          className="hero-photo"
          fetchPriority="high"
        />
        <div className="site-container hero-inner">
          <h1>
            Kamoliddin
            <br />
            <span className="gold-text">Gold</span>
          </h1>
          <p className="hero-description">
            Hayotingiz eng muhim lahzalari uchun
            <br />
            eng nafis taqinchoqlar.
          </p>
          <TelegramLink hero />
        </div>
        <div className="hero-index">
          01 <span /> NAFISLIK SAN’ATI
        </div>
      </section>
      <TrustStrip />
      <GoldWorld />
    </PageShell>
  );
}
