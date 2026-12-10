import { Gem, ShieldCheck, Car, HeartHandshake, Plane, Headphones, Gift } from "lucide-react";
export const benefits = [
  {
    icon: Gem,
    title: (
      <>
        Yuqori sifat
        <br />
        va nafislik
      </>
    ),
    text: "Har bir taqinchoqda puxta ishlangan detallar va betakror joziba.",
  },
  {
    icon: ShieldCheck,
    title: (
      <>
        Ishonchli
        <br />
        xizmat
      </>
    ),
    text: "Tanlovingizning har bir bosqichida e’tibor va shaxsiy yondashuv.",
  },
  {
    icon: Car,
    title: (
      <>
        Tez va qulay
        <br />
        buyurtma
      </>
    ),
    text: "Sevimli taqinchog‘ingizni Telegram Mini App orqali tanlang.",
  },
  {
    icon: HeartHandshake,
    title: (
      <>
        Mijozlar uchun
        <br />
        maxsus shartlar
      </>
    ),
    text: "Yangiliklar va maxsus takliflardan Telegram’da xabardor bo‘ling.",
  },
];
export function TrustStrip() {
  const items = [
    {
      icon: Gem,
      text: (
        <>
          Yuqori sifat
          <br />
          garantiyasi
        </>
      ),
    },
    {
      icon: ShieldCheck,
      text: (
        <>
          100% ishonchli
          <br />
          savdo
        </>
      ),
    },
    {
      icon: Plane,
      text: (
        <>
          Italiya va Turkiyadan
          <br />
          import
        </>
      ),
    },
    {
      icon: Headphones,
      text: (
        <>
          24/7 mijozlar
          <br />
          qo‘llab-quvvatlovi
        </>
      ),
    },
    {
      icon: Gift,
      text: (
        <>
          Maxsus chegirmalar
          <br />
          va aksiyalar
        </>
      ),
    },
  ];
  return (
    <div className="site-container trust-strip">
      {items.map(({ icon: Icon, text }, i) => (
        <div className="trust-item" key={i} data-reveal>
          <Icon />
          <p>{text}</p>
        </div>
      ))}
    </div>
  );
}
export function Benefits({ detail = false }: { detail?: boolean }) {
  if (!detail) return null;
  return (
    <section className="site-container detail-benefits">
      <div className="benefit-grid">
        {benefits.map(({ icon: Icon, title, text }, i) => (
          <article className="benefit-item" key={i} data-reveal>
            <Icon />
            <h3>{title}</h3>
            {detail && <p>{text}</p>}
          </article>
        ))}
      </div>
    </section>
  );
}
