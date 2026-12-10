import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { Menu, X, MapPin, Instagram } from "lucide-react";
import { Button } from "@/components/ui/button";
import { TelegramLink } from "./telegram-link";
import { useScrollReveal } from "@/hooks/use-scroll-reveal";
import portrait from "@/assets/jewelry-portrait.png.asset.json";
const navigation = [
  { to: "/", label: "Bosh sahifa" },
  { to: "/about", label: "Biz haqimizda" },
  { to: "/advantages", label: "Afzalliklar" },
  { to: "/contact", label: "Aloqa" },
] as const;
export function Brand() {
  return (
    <Link to="/" className="brand" aria-label="Kamoliddin Gold bosh sahifa">
      <img className="brand-mark" src="/images/kasimov-logo.jpg" alt="Kasimov Kamoliddin logotipi" />
      <span>
        <span className="brand-name">Kamoliddin Gold</span>
        <span className="brand-caption">LUXURY JEWELRY</span>
      </span>
    </Link>
  );
}
export function SiteHeader() {
  const [menu, setMenu] = useState(false);
  return (
    <header className="site-header">
      <div className="site-container header-inner">
        <Brand />
        <nav className="desktop-nav" aria-label="Asosiy navigatsiya">
          {navigation.map((n) => (
            <Link className="nav-link" key={n.to} to={n.to} activeOptions={{ exact: true }}>
              {n.label}
            </Link>
          ))}
        </nav>
        <div className="header-tools">
          <TelegramLink compact className="header-telegram" />
          <Button
            variant="ghost"
            size="icon"
            className="menu-toggle"
            aria-label={menu ? "Menyuni yopish" : "Menyuni ochish"}
            aria-expanded={menu}
            onClick={() => setMenu(!menu)}
          >
            {menu ? <X /> : <Menu />}
          </Button>
        </div>
      </div>
      {menu && (
        <nav className="mobile-nav" aria-label="Mobil navigatsiya">
          {navigation.map((n) => (
            <Link
              key={n.to}
              to={n.to}
              onClick={() => setMenu(false)}
              className="text-muted-foreground"
              activeProps={{ className: "text-primary" }}
            >
              {n.label}
            </Link>
          ))}
          <TelegramLink compact />
        </nav>
      )}
    </header>
  );
}
export function SiteFooter() {
  return (
    <>
      <section className="editorial-band">
        <img
          className="editorial-photo"
          src={portrait.url}
          alt="Nafis olmos sirg‘alar taqqan ayol"
          loading="lazy"
        />
        <div className="site-container editorial-inner">
          <div className="editorial-brand" data-reveal>
            <Brand />
            <p>Zamonaviy va nafis taqinchoqlar — endilikda siz uchun yanada yaqinroq.</p>
          </div>
          <div className="editorial-contact" data-reveal>
            <h3>Biz bilan bog‘laning</h3>
            <div className="contact-social-links">
              <TelegramLink compact />
              <a
                className="social-link"
                href="https://www.instagram.com/kamoliddin_kasimov01?bqrl=MTZoeXV1eG9wc2lkNg=="
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
              >
                <Instagram />
              </a>
            </div>
            <p>
              <MapPin /> Italiya va Turkiya mahsulotlari
            </p>
          </div>
        </div>
      </section>
      <footer className="site-footer">
        <div className="site-container footer-inner">
          <p>© 2026 Kamoliddin Gold. Barcha huquqlar himoyalangan.</p>
          <div className="footer-links">
            <Link to="/about">Biz haqimizda</Link>
            <Link to="/advantages">Afzalliklar</Link>
            <Link to="/contact">Aloqa</Link>
            <span>Nafislik. Ishonch. Siz.</span>
          </div>
        </div>
      </footer>
    </>
  );
}
export function PageShell({ children }: { children: React.ReactNode }) {
  useScrollReveal();
  return (
    <>
      <SiteHeader />
      <main>{children}</main>
      <SiteFooter />
    </>
  );
}
