import { useEffect, useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, Minus, Plus, ShoppingBag } from "lucide-react";
import { pageHead } from "@/lib/page-head";

type TelegramWebApp = {
  ready: () => void;
  expand: () => void;
  sendData?: (data: string) => void;
};

declare global {
  interface Window {
    Telegram?: {
      WebApp?: TelegramWebApp;
    };
  }
}

const testProduct = {
  id: "test-ring-01",
  name: "Sinov mahsuloti",
  category: "Uzuklar",
  description: "Katalogni sozlash uchun vaqtinchalik mahsulot.",
  image: "/images/ring.png",
};

export const Route = createFileRoute("/catalog")({
  ssr: false,
  head: () =>
    pageHead(
      "Telegram katalogi",
      "Kamoliddin Gold taqinchoqlari katalogi va Telegram Mini App sinov sahifasi.",
    ),
  component: Catalog,
});

function Catalog() {
  const [quantity, setQuantity] = useState(0);
  const [telegramApp, setTelegramApp] = useState<TelegramWebApp | null>(null);
  const [notice, setNotice] = useState("");

  useEffect(() => {
    const connectTelegram = () => {
      const app = window.Telegram?.WebApp;
      if (!app) return;

      app.ready();
      app.expand();
      setTelegramApp(app);
    };

    connectTelegram();
    if (window.Telegram?.WebApp) return;

    const script = document.createElement("script");
    script.src = "https://telegram.org/js/telegram-web-app.js";
    script.async = true;
    script.onload = connectTelegram;
    document.head.appendChild(script);

    return () => {
      script.onload = null;
      script.remove();
    };
  }, []);

  const updateQuantity = (nextQuantity: number) => {
    setQuantity(Math.max(0, nextQuantity));
    setNotice("");
  };

  const submitTestOrder = () => {
    if (quantity < 1) {
      setNotice("Avval mahsulotni savatga qo‘shing.");
      return;
    }

    if (!telegramApp?.sendData) {
      setNotice(
        "Buyurtma yuborish uchun bot Mini App buyurtmalarini qabul qilishga sozlanishi kerak.",
      );
      return;
    }

    telegramApp.sendData(
      JSON.stringify({
        type: "catalog_order",
        items: [{ id: testProduct.id, quantity }],
      }),
    );
  };

  return (
    <main className="catalog-page">
      <div className="catalog-content">
        <header className="catalog-topbar">
          <Link to="/" className="catalog-back">
            <ArrowLeft size={17} />
            <span>Asosiy sahifa</span>
          </Link>
          <span className="catalog-brand">KAMOLIDDIN GOLD</span>
          <a
            className="catalog-cart-link"
            href="#cart"
            aria-label={`Savat, ${quantity} ta mahsulot`}
          >
            <ShoppingBag size={18} />
            <span>{quantity}</span>
          </a>
        </header>

        <section className="catalog-intro">
          <p className="catalog-eyebrow">TELEGRAM MINI APP</p>
          <h1>Oltin katalogi</h1>
          <p>
            Kamoliddin Gold kolleksiyasi. Hozircha bu yerda bitta sinov
            mahsuloti bor.
          </p>
        </section>

        <section className="catalog-layout" aria-label="Mahsulotlar katalogi">
          <article className="catalog-product">
            <div className="catalog-product-image-wrap">
              <img src={testProduct.image} alt="Sinov mahsuloti — oltin uzuk" />
              <span className="catalog-test-badge">SINOV</span>
            </div>
            <div className="catalog-product-info">
              <p className="catalog-product-category">{testProduct.category}</p>
              <h2>{testProduct.name}</h2>
              <p className="catalog-product-description">
                {testProduct.description}
              </p>
              <div className="catalog-product-footer">
                <span className="catalog-product-price">Narxi kelishiladi</span>
                <button
                  type="button"
                  className="catalog-add-button"
                  onClick={() => updateQuantity(quantity + 1)}
                >
                  <ShoppingBag size={16} />
                  Savatga qo‘shish
                </button>
              </div>
            </div>
          </article>

          <aside
            className="catalog-cart"
            id="cart"
            aria-labelledby="catalog-cart-title"
          >
            <div className="catalog-cart-heading">
              <div>
                <p className="catalog-eyebrow">TANLOVINGIZ</p>
                <h2 id="catalog-cart-title">Savat</h2>
              </div>
              <ShoppingBag size={20} />
            </div>
            {quantity === 0 ? (
              <p className="catalog-cart-empty">Savat hozircha bo‘sh.</p>
            ) : (
              <div className="catalog-cart-item">
                <img src={testProduct.image} alt="" />
                <div className="catalog-cart-item-copy">
                  <strong>{testProduct.name}</strong>
                  <span>Narxi kelishiladi</span>
                  <div
                    className="catalog-quantity"
                    aria-label="Mahsulot miqdori"
                  >
                    <button
                      type="button"
                      onClick={() => updateQuantity(quantity - 1)}
                      aria-label="Miqdorni kamaytirish"
                    >
                      <Minus size={14} />
                    </button>
                    <span>{quantity}</span>
                    <button
                      type="button"
                      onClick={() => updateQuantity(quantity + 1)}
                      aria-label="Miqdorni oshirish"
                    >
                      <Plus size={14} />
                    </button>
                  </div>
                </div>
              </div>
            )}
            <button
              type="button"
              className="catalog-order-button"
              onClick={submitTestOrder}
              disabled={quantity === 0}
            >
              Telegram orqali yuborish
            </button>
            <p className="catalog-order-note" role="status" aria-live="polite">
              {notice ||
                "Bu test buyurtmasi; haqiqiy buyurtmalar botga ulanmagan."}
            </p>
          </aside>
        </section>

        <footer className="catalog-footer">
          <Link to="/">Kamoliddin Gold</Link>
          <span>Sinov katalogi</span>
        </footer>
      </div>
    </main>
  );
}
