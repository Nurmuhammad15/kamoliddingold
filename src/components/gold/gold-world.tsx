import {
  lazy,
  Suspense,
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { TelegramLink, TELEGRAM_CATALOG_URL } from "./telegram-link";
import { GOLD_SCROLL_SCRUB } from "@/lib/gold-motion";
const GoldScene = lazy(() => import("./gold-scene"));
export function GoldWorld() {
  const section = useRef<HTMLElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const progress = useRef(0);
  const [ready, setReady] = useState(false);
  const [active, setActive] = useState(false);
  const markReady = useCallback(() => setReady(true), []);
  const [mounted, setMounted] = useState(false);
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    setMounted(true);
    setReduced(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);
  useEffect(() => {
    const element = section.current;
    if (!element) return;
    const observer = new IntersectionObserver(
      ([entry]) => setActive(entry?.isIntersecting ?? false),
      { rootMargin: "150px" },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, []);
  useEffect(() => {
    if (!mounted || !section.current || !panel.current || reduced) return;
    gsap.registerPlugin(ScrollTrigger);
    const target = { value: 0 };
    const context = gsap.context(() => {
      const timeline = gsap.timeline({
        onUpdate: () => {
          progress.current = target.value;
        },
        scrollTrigger: {
          trigger: section.current,
          start: "top top",
          end: () => `+=${window.innerHeight * 1.15}`,
          pin: panel.current,
          scrub: GOLD_SCROLL_SCRUB,
          invalidateOnRefresh: true,
        },
      });
      timeline.to(target, { value: 1, ease: "none", duration: 1 }, 0);
      if (!window.matchMedia("(max-width: 760px)").matches) {
        timeline.fromTo(
          ".world-stage",
          { xPercent: 0, y: 0 },
          { xPercent: 38.125, y: 0, ease: "none", duration: 1 },
          0,
        );
        timeline.fromTo(
          ".world-copy",
          { opacity: 0, x: -34 },
          { opacity: 1, x: 0, ease: "power2.out", duration: 0.48 },
          0.42,
        );
      }
    }, section);
    const refresh = () => ScrollTrigger.refresh();
    document.fonts.ready.then(refresh);
    return () => context.revert();
  }, [mounted, reduced]);
  return (
    <section ref={section} className="world-scroll" aria-label="Gold World">
      <div ref={panel} className="world-panel">
        <div className="site-container world-inner">
          <div className="world-copy">
            <p className="eyebrow">Oltin olami</p>
            <h2>
              Butun katalog
              <br />
              endilikda Telegram’da!
            </h2>
            <p className="section-description">
              Ajoyib taqinchoqlar dunyosini Telegram Mini App orqali oching va
              o‘zingizga yoqqanini tanlang.
            </p>
            <TelegramLink href={TELEGRAM_CATALOG_URL} className="catalog-entry-link">
              Katalogni ko‘rish
            </TelegramLink>
          </div>
          <div className="world-stage" data-scene-ready={ready || undefined}>
            {mounted && (
              <Suspense fallback={null}>
                <GoldScene
                  progress={progress}
                  reduced={reduced}
                  active={active}
                  onReady={markReady}
                />
              </Suspense>
            )}
            <p className="world-label">KAMOLIDDIN GOLD WORLD</p>
          </div>
        </div>
      </div>
    </section>
  );
}
