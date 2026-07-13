"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { nav, hotel } from "../data";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav className={`nav${scrolled ? " scrolled" : ""}`}>
      <div className="container">
        <Link href="/" className="brand" onClick={() => setOpen(false)}>
          <span className="brand-mark">Y</span>
          <span className="brand-text">
            <b>Yarl Beach</b>
            <span>{hotel.locationShort}</span>
          </span>
        </Link>

        <ul className={`nav-links${open ? " open" : ""}`}>
          {nav.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                className={pathname === item.href ? "active" : ""}
                onClick={() => setOpen(false)}
              >
                {item.label}
              </Link>
            </li>
          ))}
          <li>
            <Link
              href="/contact#book"
              className="btn btn-gold"
              style={{ padding: "10px 22px" }}
              onClick={() => setOpen(false)}
            >
              Book Now
            </Link>
          </li>
        </ul>

        <button
          className={`nav-toggle${open ? " active" : ""}`}
          aria-label="Menu"
          onClick={() => setOpen((v) => !v)}
        >
          <span></span>
          <span></span>
          <span></span>
        </button>
      </div>
    </nav>
  );
}
