import { useState } from "react";
import { Send, ArrowUpRight, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
// Only an owner-supplied destination may be used; never invent a Telegram account.
export const TELEGRAM_URL: string | null = "https://t.me/kamoliddin_kasimov01";
export const TELEGRAM_CATALOG_URL = "https://t.me/kamoliddin_gold_bot?startapp";
export function TelegramLink({
  compact = false,
  hero = false,
  children,
  className = "",
  href = TELEGRAM_URL,
}: {
  compact?: boolean;
  hero?: boolean;
  children?: React.ReactNode;
  className?: string;
  href?: string | null;
}) {
  const [open, setOpen] = useState(false);
  const content = (
    <>
      <Send size={hero ? 23 : 17} fill="currentColor" strokeWidth={1.2} />
      {hero ? (
        <span className="button-copy">
          Telegram kanalga o‘tish<small>rasmiy kanal</small>
        </span>
      ) : (
        (children ?? "Telegram")
      )}{" "}
      {compact ? <ArrowUpRight size={12} /> : <ChevronRight className="telegram-arrow" size={18} />}
    </>
  );
  return (
    <>
      {href ? (
        <Button variant={compact ? "goldOutline" : "gold"} asChild className={className}>
          <a href={href} target="_blank" rel="noopener noreferrer">
            {content}
          </a>
        </Button>
      ) : (
        <Button
          variant={compact ? "goldOutline" : "gold"}
          className={className}
          onClick={() => setOpen(true)}
        >
          {content}
        </Button>
      )}
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="telegram-notice">
          <DialogHeader>
            <DialogTitle>Telegram katalogi</DialogTitle>
            <DialogDescription>Tez orada</DialogDescription>
          </DialogHeader>
          <p>
            Kamoliddin Gold katalogi Telegram Mini App’da ochiladi. Rasmiy havola tez orada shu
            yerda mavjud bo‘ladi.
          </p>
          <Button variant="goldOutline" onClick={() => setOpen(false)}>
            Yopish
          </Button>
        </DialogContent>
      </Dialog>
    </>
  );
}
