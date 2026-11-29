"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Menu, MessageSquare, X } from "lucide-react";

interface HeaderProps {
  onOpenChat: () => void;
}

const NAV_ITEMS = [
  { id: "services", label: "Services", href: "#services" },
  { id: "showcase", label: "Results", href: "#showcase" },
  { id: "owner", label: "Founder", href: "#owner" },
  { id: "reviews", label: "Reviews", href: "#reviews" },
  { id: "orderform", label: "Order", href: "#orderform" },
  { id: "payment", label: "Payment", href: "#payment" },
  { id: "contact", label: "Contact", href: "#contact" },
];

const NAV_ID_SET = new Set(NAV_ITEMS.map((item) => item.id));

const ALL_SECTION_IDS = [
  "home",
  "services",
  "showcase",
  "owner",
  "reviews",
  "orderform",
  "payment",
  "faq",
  "contact",
];

export function Header({ onOpenChat }: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("");

  useEffect(() => {
    let rafId = 0;

    const updateNavState = () => {
      rafId = 0;
      setScrolled(window.scrollY > 18);

      const focalLine = Math.max(120, window.innerHeight * 0.35);
      const nearBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 60;

      if (nearBottom) {
        setActiveSection(NAV_ITEMS[NAV_ITEMS.length - 1].id);
        return;
      }

      let current = "";
      for (const id of ALL_SECTION_IDS) {
        const el = document.getElementById(id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= focalLine) {
          current = id;
        } else {
          break;
        }
      }

      setActiveSection(NAV_ID_SET.has(current) ? current : "");
    };

    const onScrollOrResize = () => {
      if (!rafId) {
        rafId = requestAnimationFrame(updateNavState);
      }
    };

    updateNavState();
    window.addEventListener("scroll", onScrollOrResize, { passive: true });
    window.addEventListener("resize", onScrollOrResize, { passive: true });

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScrollOrResize);
      window.removeEventListener("resize", onScrollOrResize);
    };
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className={`site-header${scrolled ? " scrolled" : ""}`}>
      <div className="container header-inner">
        {/* Clean Minimal Brand Wordmark */}
        <a className="brand" href="#home" onClick={closeMenu}>
          <img
            src="/images/logo.png"
            alt="Ahsan Growth Agency logo"
            className="brand-logo-mark"
          />
          <span className="brand-text">
            <strong>Ahsan Growth</strong> Agency
          </span>
        </a>

        {/* Airy Center Navigation with Smooth Underline Indicator */}
        <nav className="nav-links" aria-label="Primary Navigation">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.href}
                href={item.href}
                className={`nav-link-item${isActive ? " active" : ""}`}
                onClick={() => setActiveSection(item.id)}
              >
                <span>{item.label}</span>
                {isActive && (
                  <motion.span
                    layoutId="navUnderline"
                    className="nav-active-underline"
                    transition={{ type: "spring", stiffness: 420, damping: 34 }}
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Minimal Right Actions (No Social Icon Clutter) */}
        <div className="header-actions">
          <button
            type="button"
            className="nav-chat-btn desktop-cta"
            onClick={onOpenChat}
          >
            <span className="nav-chat-dot" aria-hidden="true" />
            Live Assistant
          </button>

          <a className="btn btn-ivory btn-sm desktop-cta" href="#orderform">
            Start Project
            <ArrowUpRight size={15} />
          </a>

          <button
            type="button"
            className="menu-toggle"
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            {menuOpen ? <X size={19} /> : <Menu size={19} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            style={{ overflow: "hidden" }}
          >
            <div className="container mobile-drawer">
              {NAV_ITEMS.map((item) => (
                <a key={item.href} href={item.href} onClick={closeMenu}>
                  {item.label}
                </a>
              ))}
              <div className="mobile-drawer-actions">
                <button
                  type="button"
                  className="btn btn-outline-dark btn-sm"
                  onClick={() => {
                    closeMenu();
                    onOpenChat();
                  }}
                >
                  <MessageSquare size={15} />
                  Live Assistant
                </button>
                <a
                  className="btn btn-accent btn-sm"
                  href="#orderform"
                  onClick={closeMenu}
                >
                  Start Project
                  <ArrowUpRight size={15} />
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
