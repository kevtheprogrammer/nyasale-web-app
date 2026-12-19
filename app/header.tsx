
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const navLinks = [
  { name: "Home", href: "/" },
  { name: "About Us", href: "/about" },
  { name: "Our Vision", href: "/vision" },
  { name: "Focus Areas", href: "/focus-areas" },
  { name: "Our Approach", href: "/approach" },
  { name: "Contact Us", href: "/contact" },
];

export default function Header() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  return (
    <header>
      <div className="wrap bar">
        {/* Brand */}
        <Link className="brand" href="/">
          <img
            decoding="async"
            src="/logo.png"
            alt="Nyasale Association emblem"
          />
          <b>Nyasale Minerals &amp; Mining Association Ltd</b>
        </Link>

        {/* Mobile Menu Button */}
        <button
          className="menu"
          type="button"
          aria-expanded={menuOpen}
          aria-controls="nav"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          <span></span>
          <span></span>
          <span></span>
        </button>

        {/* Navigation */}
        <nav id="nav" className={menuOpen ? "open" : ""}>
          {navLinks.map((link) => {
            const isActive =
              pathname === link.href ||
              (link.href !== "/" &&
                pathname.startsWith(`${link.href}/`));

            return (
              <Link
                key={link.href}
                href={link.href}
                className={isActive ? "active" : ""}
                aria-current={isActive ? "page" : undefined}
                onClick={() => setMenuOpen(false)}
              >
                {link.name}
              </Link>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
