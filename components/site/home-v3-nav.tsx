/* eslint-disable @next/next/no-img-element -- static export uses plain img, same as the other pages */
"use client";

import { useEffect, useId, useState } from "react";
import { ENQUIRE_HREF, NAV_LINKS } from "@/lib/home-v3";

const ICON = "/v3/home";

export function HomeV3Nav() {
  const menuId = useId();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") setOpen(false);
    }

    const desktop = window.matchMedia("(min-width: 1200px)");
    function onChange() {
      if (desktop.matches) setOpen(false);
    }

    document.addEventListener("keydown", onKey);
    desktop.addEventListener("change", onChange);
    document.getElementById(menuId)?.querySelector("a")?.focus();
    return () => {
      document.body.style.overflow = previous;
      document.removeEventListener("keydown", onKey);
      desktop.removeEventListener("change", onChange);
    };
  }, [open, menuId]);

  return (
    <header className={`home-nav${open ? " is-open" : ""}`}>
      <a className="skip" href="#content">
        Skip to content
      </a>
      <a className="brand" href="/">
        <img className="mark mark-m" src={`${ICON}/nh-mark-nav-mobile-32.svg`} alt="" width={32} height={32} />
        <img className="mark mark-d" src={`${ICON}/nh-mark-nav-desktop-56.svg`} alt="" width={56} height={56} />
        <span className="divider" aria-hidden="true" />
        <span className="brand-name">Nic Haralambous</span>
      </a>
      <div className="nav-spacer" />
      <nav className="nav-links" aria-label="Primary">
        {NAV_LINKS.map((link) => (
          <a key={link.label} href={link.href}>
            {link.label}
          </a>
        ))}
      </nav>
      <a className="nav-cta" href={ENQUIRE_HREF}>
        Check availability
        <img src={`${ICON}/arrow-up-right-nav-cta-white.svg`} alt="" width={16} height={16} />
      </a>
      <button
        type="button"
        className="burger"
        aria-label={open ? "Close menu" : "Open menu"}
        aria-expanded={open}
        aria-controls={menuId}
        onClick={() => setOpen((value) => !value)}
      >
        {open ? (
          <span className="burger-x" aria-hidden="true" />
        ) : (
          <img src={`${ICON}/menu-hamburger-mobile-28.svg`} alt="" width={28} height={28} />
        )}
      </button>
      <div id={menuId} className="menu" hidden={!open}>
        <nav aria-label="Primary">
          {NAV_LINKS.map((link) => (
            <a key={link.label} href={link.href} onClick={() => setOpen(false)}>
              {link.label}
            </a>
          ))}
          <a className="menu-cta" href={ENQUIRE_HREF} onClick={() => setOpen(false)}>
            Check availability
            <img src={`${ICON}/arrow-up-right-nav-cta-white.svg`} alt="" width={16} height={16} />
          </a>
        </nav>
      </div>
    </header>
  );
}
