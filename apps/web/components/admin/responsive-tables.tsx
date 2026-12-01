"use client";

import { useEffect } from "react";

/**
 * Copies each table header label onto its row cells as `data-label`, so the
 * mobile stacked-card CSS (see admin layout) can show "label: value" pairs.
 * Re-runs when the DOM changes (rows load/paginate/filter).
 */
export function ResponsiveTables() {
  useEffect(() => {
    const apply = () => {
      document.querySelectorAll<HTMLTableElement>("main table").forEach((table) => {
        const heads = Array.from(table.querySelectorAll("thead th")).map(
          (th) => th.textContent?.trim() ?? "",
        );
        table.querySelectorAll("tbody tr").forEach((tr) => {
          Array.from(tr.children).forEach((cell, i) => {
            const label = heads[i];
            if (!(cell instanceof HTMLElement) || cell.hasAttribute("colspan")) return;
            if (label) {
              if (cell.getAttribute("data-label") !== label) cell.setAttribute("data-label", label);
            } else if (cell.hasAttribute("data-label")) {
              cell.removeAttribute("data-label");
            }
          });
        });
      });
    };
    apply();
    const main = document.querySelector("main") ?? document.body;
    const mo = new MutationObserver(apply);
    mo.observe(main, { childList: true, subtree: true });
    return () => mo.disconnect();
  }, []);
  return null;
}
