import { createFileRoute } from "@tanstack/react-router";
import { PageShell } from "@/components/gold/site-shell";
import { TELEGRAM_CATALOG_URL, TelegramLink } from "@/components/gold/telegram-link";
import { pageHead } from "@/lib/page-head";
import portrait from "@/assets/jewelry-portrait.png.asset.json";
export const Route = createFileRoute("/about")({
  head: () =>
    pageHead(
      "Biz haqimizda",
      "Kamoliddin Gold — nafislik, e’tibor va ishonch. Italiya va Turkiyaning zargarlik san’atidan ilhomlangan taqinchoqlar.",
    ),
  component: About,
});
function About() {
  return (
    <PageShell>
      <section className="site-container page-intro">
        <p className="eyebrow">Bizning hikoyamiz</p>
        <h1>
          Nafislik — har bir <span className="gold-text">detalda.</span>
        </h1>
        <p>
          Kamoliddin Gold — hayotingizning eng qadrli lahzalariga hamroh bo‘ladigan taqinchoqlar
          olami. Biz uchun go‘zallik nafaqat ko‘rinishda, balki har bir detalga berilgan e’tiborda.
        </p>
      </section>
      <section className="site-container about-story">
        <img src={portrait.url} alt="Kamoliddin Gold nafis zargarlik uslubi" data-reveal />
        <div data-reveal>
          <p className="eyebrow">Kamoliddin Gold</p>
          <h2>
            Siz kabi
            <br />
            betakror.
          </h2>
          <p>
            Italiya va Turkiyadan keltirilgan taqinchoqlar orqali klassik nafosat va zamonaviy didni
            birlashtiramiz. Har bir tanlov — o‘zingizni ifoda etishning yangi usuli.
          </p>
          <p>
            Yaqiningiz uchun unutilmas sovg‘a yoki o‘zingiz uchun alohida e’tibor. Butun
            kolleksiyamiz bilan rasmiy Telegram Mini App’da tanishing.
          </p>
          <TelegramLink href={TELEGRAM_CATALOG_URL}>Kolleksiyani kashf eting</TelegramLink>
        </div>
      </section>
    </PageShell>
  );
}
