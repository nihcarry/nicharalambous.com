/* eslint-disable @next/next/no-img-element -- static export uses plain img, same as the other pages */
"use client";

import { useEffect, useId, useState, type FocusEvent, type KeyboardEvent } from "react";
import { ENQUIRE_HREF, NAV_GROUPS, type NavChild } from "@/lib/home-v3";

const ICON = "/v3/home";

function childProps(link: NavChild) {
  return link.external ? { target: "_blank" as const, rel: "noopener noreferrer" } : {};
}

export function HomeV3Nav() {
  const menuId = useId();
  const [menuOpen, setMenuOpen] = useState(false);
  const [openDrop, setOpenDrop] = useState<string | null>(null);
  const [mobileGroup, setMobileGroup] = useState<string | null>(null);

  useEffect(() => {
    if (!menuOpen) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    function onKey(event: globalThis.KeyboardEvent) {
      if (event.key === "Escape") setMenuOpen(false);
    }

    const desktop = window.matchMedia("(min-width: 1200px)");
    function onChange() {
      if (desktop.matches) setMenuOpen(false);
    }

    document.addEventListener("keydown", onKey);
    desktop.addEventListener("change", onChange);
    document.getElementById(menuId)?.querySelector<HTMLElement>("button, a")?.focus();
    return () => {
      document.body.style.overflow = previous;
      document.removeEventListener("keydown", onKey);
      desktop.removeEventListener("change", onChange);
    };
  }, [menuOpen, menuId]);

  function onDropKey(event: KeyboardEvent<HTMLButtonElement>, id: string, panelId: string) {
    if (event.key === "Escape") {
      setOpenDrop(null);
      return;
    }
    if (event.key === "ArrowDown") {
      event.preventDefault();
      setOpenDrop(id);
      document.getElementById(panelId)?.querySelector<HTMLElement>("a")?.focus();
    }
  }

  function onItemBlur(event: FocusEvent<HTMLDivElement>) {
    if (!event.currentTarget.contains(event.relatedTarget)) setOpenDrop(null);
  }

  return (
    <header className={`home-nav${menuOpen ? " is-open" : ""}`}>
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
        {NAV_GROUPS.map((group) => {
          const panelId = `${menuId}-${group.id}`;
          const isOpen = openDrop === group.id;
          return (
            <div
              key={group.id}
              className={`nav-item${isOpen ? " is-open" : ""}`}
              onMouseEnter={() => setOpenDrop(group.id)}
              onMouseLeave={() => setOpenDrop(null)}
              onFocus={() => setOpenDrop(group.id)}
              onBlur={onItemBlur}
            >
              <button
                type="button"
                className="nav-parent"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpenDrop(group.id)}
                onKeyDown={(event) => onDropKey(event, group.id, panelId)}
              >
                {group.label}
                <span className="nav-caret" aria-hidden="true">
                  ▾
                </span>
              </button>
              <div className="nav-drop" id={panelId} role="group" aria-label={group.label} hidden={!isOpen}>
                {group.links.map((link) => (
                  <a key={link.label} href={link.href} {...childProps(link)}>
                    {link.label}
                  </a>
                ))}
              </div>
            </div>
          );
        })}
      </nav>
      <a className="nav-cta" href={ENQUIRE_HREF}>
        Check availability
        <img src={`${ICON}/arrow-up-right-nav-cta-white.svg`} alt="" width={16} height={16} />
      </a>
      <button
        type="button"
        className="burger"
        aria-label={menuOpen ? "Close menu" : "Open menu"}
        aria-expanded={menuOpen}
        aria-controls={menuId}
        onClick={() => setMenuOpen((value) => !value)}
      >
        {menuOpen ? (
          <span className="burger-x" aria-hidden="true" />
        ) : (
          <img src={`${ICON}/menu-hamburger-mobile-28.svg`} alt="" width={28} height={28} />
        )}
      </button>
      <div id={menuId} className="menu" hidden={!menuOpen}>
        <nav aria-label="Primary">
          {NAV_GROUPS.map((group) => {
            const expanded = mobileGroup === group.id;
            const panelId = `${menuId}-m-${group.id}`;
            return (
              <div key={group.id} className="nav-group">
                <button
                  type="button"
                  className="nav-acc"
                  aria-expanded={expanded}
                  aria-controls={panelId}
                  onClick={() => setMobileGroup((current) => (current === group.id ? null : group.id))}
                >
                  {group.label}
                  <span className="nav-caret" aria-hidden="true">
                    {expanded ? "▴" : "▾"}
                  </span>
                </button>
                <div className="nav-sub" id={panelId} hidden={!expanded}>
                  {group.links.map((link) => (
                    <a key={link.label} href={link.href} onClick={() => setMenuOpen(false)} {...childProps(link)}>
                      {link.label}
                    </a>
                  ))}
                </div>
              </div>
            );
          })}
          <a className="menu-cta" href={ENQUIRE_HREF} onClick={() => setMenuOpen(false)}>
            Check availability
            <img src={`${ICON}/arrow-up-right-nav-cta-white.svg`} alt="" width={16} height={16} />
          </a>
        </nav>
      </div>
    </header>
  );
}
