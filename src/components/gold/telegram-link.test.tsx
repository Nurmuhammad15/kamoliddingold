import { render, screen, cleanup } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { TELEGRAM_CATALOG_URL, TelegramLink } from "./telegram-link";

afterEach(cleanup);

describe("Official Telegram destination", () => {
  it("opens the owner's exact bot for every Telegram button variant", () => {
    render(<><TelegramLink /><TelegramLink compact /><TelegramLink hero /></>);
    const links = screen.getAllByRole("link");
    expect(links).toHaveLength(3);
    for (const link of links) {
      expect(link).toHaveAttribute("href", "https://t.me/kamoliddin_kasimov01");
      expect(link).toHaveAttribute("target", "_blank");
      expect(link).toHaveAttribute("rel", "noopener noreferrer");
    }
  });
  it("uses a custom catalog destination for the Gold World button", () => {
    render(<TelegramLink href={TELEGRAM_CATALOG_URL}>Katalogni ko‘rish</TelegramLink>);
    expect(screen.getByRole("link")).toHaveAttribute(
      "href",
      "https://t.me/kamoliddin_gold_bot?startapp",
    );
  });
});