"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const NAV = [
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/services-faq", label: "FAQ" },
  { href: "/testimonials", label: "Testimonials" },
  { href: "/contact", label: "Contact" },
];

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  // Lock page scroll while the mobile menu is open; close it with Escape.
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const close = () => setOpen(false);

  return (
    <>
      <a className="wh-btn wh-skip" href="#page">
        Skip to Content
      </a>
      <header className="wh-header">
        {!open && <div className="wh-header__shadow" />}
        {!open && <div className="wh-header__bg" />}
        <div className="wh-header__inner">
          <Link href="/" className="wh-header__title" onClick={close}>
            Wise Heart Midwifery
          </Link>
          <div className="wh-header__right">
            <nav className="wh-nav" aria-label="Main">
              {NAV.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={pathname === item.href ? "page" : undefined}
                >
                  {item.label}
                </Link>
              ))}
            </nav>
            <Link href="/contact" className="wh-btn">
              Book a Consultation
            </Link>
          </div>
          <button
            type="button"
            className="wh-burger"
            aria-label={open ? "Close Menu" : "Open Menu"}
            aria-expanded={open}
            aria-controls="wh-mobile-menu"
            onClick={() => setOpen((v) => !v)}
          >
            <span />
            <span />
          </button>
        </div>
      </header>
      <div id="wh-mobile-menu" className="wh-menu" data-open={open} aria-hidden={!open}>
        <nav className="wh-menu__links" aria-label="Mobile">
          {NAV.map((item) => (
            <Link key={item.href} href={item.href} onClick={close} tabIndex={open ? 0 : -1}>
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="wh-menu__cta">
          <Link href="/contact" className="wh-btn" onClick={close} tabIndex={open ? 0 : -1}>
            Book a Consultation
          </Link>
        </div>
      </div>
    </>
  );
}
