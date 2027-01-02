"use client";
// Two Vercel Web Analytics events, ported from TCG Prices (DECISIONS.md, 2026-11-18):
//   ai_referral: a visit from ChatGPT, Perplexity, Claude, Gemini, Copilot and the like, once per session (lib/ai-referral.ts);
//   buy_click: a click on a paid row (TCGplayer, eBay, Amazon or Fetch TCG), with the game (the plan keeps two properties per event).
//   share_visit: a visit a shared link (utm_source=share, ShareButton) brought, once per session (2026-11-18).
// Nothing is stored beyond sessionStorage; no address or text is read.
import { useEffect } from "react";
import { track } from "@vercel/analytics";
import { aiSourceOf } from "@/lib/ai-referral";

export function Trackers() {
  useEffect(() => {
    let src: string | null = null;
    try {
      src = sessionStorage.getItem("ai_source");
    } catch {}
    if (!src) {
      src = aiSourceOf(
        document.referrer,
        new URLSearchParams(location.search).get("utm_source"),
      );
      if (src) {
        try {
          sessionStorage.setItem("ai_source", src);
        } catch {}
        track("ai_referral", {
          assistant: src,
          page: location.pathname.slice(0, 80),
        });
      }
    }
    try {
      const q = new URLSearchParams(location.search);
      if (q.get("utm_source") === "share" && !sessionStorage.getItem("share_visit")) {
        sessionStorage.setItem("share_visit", "1");
        track("share_visit", { medium: (q.get("utm_medium") || "page").slice(0, 20) });
      }
    } catch {}
    const onClick = (e: MouseEvent) => {
      const a = (e.target as Element | null)?.closest?.("a");
      if (!a) return;
      const href = a.getAttribute("href") || "";
      const network = href.startsWith("/singles/out/tcgplayer") || href.startsWith("https://partner.tcgplayer.com/")
        ? "tcgplayer"
        : /(^|\.)ebay\.[a-z.]+\//.test(href.replace(/^https?:\/\//, ""))
          ? "ebay"
          : /^https:\/\/www\.fetchtcg\.com\//.test(href)
            ? "fetchtcg"
            : /^https:\/\/www\.amazon\.com\//.test(href)
              ? "amazon"
              : null;
      if (!network) return;
      track("buy_click", {
        network,
        game: location.pathname.split("/")[2] || "home",
        ...(a.dataset.kind ? { kind: a.dataset.kind.slice(0, 20) } : {}),
      });
    };
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, []);
  return null;
}
