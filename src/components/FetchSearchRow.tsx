"use client";

import { useEffect, useState } from "react";

/**
 * The card page's Fetch TCG row (owner, 2026-12-17: Fetch in more places). Fetch is an Australian and New Zealand marketplace, so
 * the server HTML has nothing here: only a browser in an Australian or New Zealand time zone draws the row. A paid link (Ad, our
 * referral code), a search of Fetch's catalogue for this card; no price is claimed.
 */
export function FetchSearchRow({ href }: { href: string }) {
  const [show, setShow] = useState(false);
  useEffect(() => {
    try {
      const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || "";
      setShow(/^Australia\//.test(tz) || /^Pacific\/(Auckland|Chatham)$/.test(tz));
    } catch {
      /* no time zone: no row */
    }
  }, []);
  if (!show) return null;
  return (
    <li className="card" data-fetch-row>
      <span>
        <b>Fetch TCG</b> <span className="small">Ad</span>
        <span className="small" style={{ display: "block" }}>
          Australian and NZ sellers, prices in A$ or NZ$
        </span>
      </span>
      <a className="btn" href={href} rel="sponsored nofollow noopener" target="_blank" data-kind="fetch">
        Search on Fetch ↗
      </a>
    </li>
  );
}
