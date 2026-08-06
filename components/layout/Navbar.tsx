"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import Button from "@/components/ui/Button";

const navLinks = [
  { href: "/harga", label: "Harga" },
  { href: "/reader", label: "Reader" },
  { href: "/blog", label: "Blog" },
  { href: "/testimoni", label: "Testimoni" },
  { href: "/faq", label: "FAQ" },
  { href: "/kontak", label: "Kontak" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header
      style={{
        position: "sticky",
        top: 0,
        zIndex: 50,
        background: "rgba(13, 10, 26, 0.85)",
        backdropFilter: "blur(20px)",
        WebkitBackdropFilter: "blur(20px)",
        borderBottom: "1px solid var(--color-border-subtle)",
      }}
    >
      <nav className="container-xl flex items-center justify-between py-4">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2">
          <span
            style={{
              fontFamily: "var(--font-cinzel), serif",
              fontSize: "1.25rem",
              fontWeight: 700,
              background: "var(--gradient-gold)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}
          >
            ✦ Tarot Reader
          </span>
          <span
            style={{
              fontSize: "0.75rem",
              color: "var(--color-text-muted)",
              marginTop: "2px",
            }}
          >
            Bandung
          </span>
        </Link>

        {/* Desktop Nav */}
        <ul className="hidden md:flex items-center gap-1">
          {navLinks.map((link) => {
            const isActive = pathname === link.href;
            return (
              <li key={link.href}>
                <Link
                  href={link.href}
                  style={{
                    padding: "0.5rem 0.875rem",
                    borderRadius: "var(--radius-sm)",
                    fontSize: "0.9rem",
                    color: isActive
                      ? "var(--color-gold)"
                      : "var(--color-text-secondary)",
                    background: isActive
                      ? "var(--color-gold-glow)"
                      : "transparent",
                    transition: "all var(--transition-fast)",
                    display: "block",
                  }}
                  className="hover:!text-[var(--color-text-primary)] hover:!bg-[var(--color-surface-hover)]"
                >
                  {link.label}
                </Link>
              </li>
            );
          })}
        </ul>

        {/* CTA */}
        <div className="hidden md:flex items-center gap-3">
          <Button href="/login" variant="ghost" size="sm">
            Masuk
          </Button>
          <Button href="/booking" variant="gold" size="sm">
            Booking Sekarang
          </Button>
        </div>

        {/* Mobile Hamburger */}
        <button
          className="md:hidden flex flex-col gap-1.5 p-2"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
          id="mobile-menu-toggle"
        >
          <span
            style={{
              display: "block",
              width: "22px",
              height: "2px",
              background: "var(--color-gold)",
              transition: "all var(--transition-base)",
              transform: menuOpen ? "rotate(45deg) translateY(6px)" : "none",
            }}
          />
          <span
            style={{
              display: "block",
              width: "22px",
              height: "2px",
              background: "var(--color-gold)",
              opacity: menuOpen ? 0 : 1,
              transition: "all var(--transition-base)",
            }}
          />
          <span
            style={{
              display: "block",
              width: "22px",
              height: "2px",
              background: "var(--color-gold)",
              transition: "all var(--transition-base)",
              transform: menuOpen ? "rotate(-45deg) translateY(-6px)" : "none",
            }}
          />
        </button>
      </nav>

      {/* Mobile Menu */}
      {menuOpen && (
        <div
          style={{
            background: "var(--color-bg-secondary)",
            borderTop: "1px solid var(--color-border-subtle)",
          }}
          className="md:hidden"
        >
          <div className="container-xl py-4 flex flex-col gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                style={{
                  padding: "0.75rem 1rem",
                  borderRadius: "var(--radius-sm)",
                  color: pathname === link.href
                    ? "var(--color-gold)"
                    : "var(--color-text-secondary)",
                  background: pathname === link.href
                    ? "var(--color-gold-glow)"
                    : "transparent",
                }}
              >
                {link.label}
              </Link>
            ))}
            <div className="flex flex-col gap-2 pt-3 border-t border-[var(--color-border-subtle)]">
              <Button href="/login" variant="ghost" size="sm">
                Masuk
              </Button>
              <Button href="/booking" variant="gold" size="sm">
                Booking Sekarang
              </Button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
