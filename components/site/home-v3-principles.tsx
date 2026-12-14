/* eslint-disable @next/next/no-img-element -- static export uses plain img, same as the other pages */
"use client";

import { useId, useState } from "react";
import { PRINCIPLES } from "@/lib/home-v3";

const ICON = "/v3/home";

export function HomeV3Principles() {
  const baseId = useId();
  const [open, setOpen] = useState<ReadonlySet<string>>(() => new Set());

  function toggle(num: string) {
    setOpen((current) => {
      const next = new Set(current);
      if (next.has(num)) next.delete(num);
      else next.add(num);
      return next;
    });
  }

  return (
    <ol className="principle-list">
      {PRINCIPLES.map((item) => {
        const isOpen = open.has(item.num);
        const buttonId = `${baseId}-${item.num}-button`;
        const panelId = `${baseId}-${item.num}-panel`;
        return (
          <li key={item.num}>
            <button
              type="button"
              id={buttonId}
              className="principle-row"
              aria-expanded={isOpen}
              aria-controls={panelId}
              onClick={() => toggle(item.num)}
            >
              <span className="idx">{item.num}</span>
              <span className="pname">{item.name}</span>
              {isOpen ? (
                <span className="sign" aria-hidden="true">
                  {"\u2212"}
                </span>
              ) : (
                <span className="sign" aria-hidden="true">
                  <img className="plus-d" src={`${ICON}/plus-desktop-26.svg`} alt="" width={26} height={26} />
                  <img className="plus-m" src={`${ICON}/plus-mobile-18.svg`} alt="" width={18} height={18} />
                </span>
              )}
            </button>
            <div id={panelId} className="principle-panel" role="region" aria-labelledby={buttonId} hidden={!isOpen}>
              <p>{item.body}</p>
            </div>
          </li>
        );
      })}
    </ol>
  );
}
