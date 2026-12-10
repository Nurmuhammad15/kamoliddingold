import { useEffect, useLayoutEffect } from "react";

// useLayoutEffect on the client so hidden state is applied before the first paint (no flash);
// plain useEffect on the server, where neither runs.
const useIsoLayoutEffect = typeof window === "undefined" ? useEffect : useLayoutEffect;

export const REVEAL_STAGGER_MS = 55;
export const REVEAL_MAX_STAGGER_MS = 165;

/**
 * Reveals every `[data-reveal]` element on the page as it scrolls into view.
 * - Elements stay fully visible without JS (CSS only hides `data-reveal="pending"`).
 * - Siblings inside one parent are staggered automatically.
 * - Does nothing when the visitor prefers reduced motion.
 */
export function useScrollReveal() {
  useIsoLayoutEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const elements = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]"));
    if (!elements.length) return;

    const timers = new Set<number>();
    const settle = (el: HTMLElement) => {
      el.setAttribute("data-reveal", "done");
      el.style.removeProperty("--reveal-delay");
    };
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const el = entry.target as HTMLElement;
          observer.unobserve(el);
          el.setAttribute("data-reveal", "in");
          // Drop the stagger delay afterwards so hover transitions react instantly.
          const delay = Number.parseFloat(el.style.getPropertyValue("--reveal-delay")) || 0;
          timers.add(window.setTimeout(() => settle(el), delay + 520));
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -6% 0px" },
    );

    for (const el of elements) {
      const siblings = el.parentElement
        ? Array.from(el.parentElement.children).filter((c) => c.hasAttribute("data-reveal"))
        : [el];
      const index = Math.max(0, siblings.indexOf(el));
      el.style.setProperty(
        "--reveal-delay",
        `${Math.min(index * REVEAL_STAGGER_MS, REVEAL_MAX_STAGGER_MS)}ms`,
      );
      el.setAttribute("data-reveal", "pending");
      observer.observe(el);
    }

    return () => {
      observer.disconnect();
      timers.forEach((t) => window.clearTimeout(t));
      // Never leave content hidden if the effect is torn down mid-flight.
      for (const el of elements) {
        if (el.getAttribute("data-reveal") === "pending" || el.getAttribute("data-reveal") === "in")
          settle(el);
      }
    };
  }, []);
}
