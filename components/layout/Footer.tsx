import Link from "next/link";

const footerLinks = {
  Layanan: [
    { href: "/harga", label: "Paket & Harga" },
    { href: "/reader", label: "Daftar Reader" },
    { href: "/booking", label: "Booking Sesi" },
    { href: "/testimoni", label: "Testimoni" },
  ],
  Informasi: [
    { href: "/blog", label: "Blog & Artikel" },
    { href: "/faq", label: "FAQ" },
    { href: "/kontak", label: "Kontak Kami" },
    { href: "/kebijakan", label: "Kebijakan Privasi" },
  ],
  Akun: [
    { href: "/login", label: "Masuk" },
    { href: "/daftar", label: "Daftar Akun" },
    { href: "/dashboard", label: "Area Member" },
  ],
};

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer
      style={{
        background: "var(--color-bg-secondary)",
        borderTop: "1px solid var(--color-border)",
        marginTop: "auto",
      }}
    >
      {/* Decorative top line */}
      <div className="divider-gold" />

      <div className="container-xl py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="mb-4">
              <span
                style={{
                  fontFamily: "var(--font-cinzel), serif",
                  fontSize: "1.4rem",
                  fontWeight: 700,
                  background: "var(--gradient-gold)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                  display: "block",
                }}
              >
                ✦ Tarot Reader
              </span>
              <span style={{ color: "var(--color-text-muted)", fontSize: "0.8rem" }}>
                Bandung
              </span>
            </div>
            <p
              style={{
                color: "var(--color-text-secondary)",
                fontSize: "0.875rem",
                lineHeight: 1.8,
                maxWidth: "240px",
              }}
            >
              Platform konsultasi tarot online terpercaya. Temukan makna perjalanan hidup Anda bersama reader berpengalaman.
            </p>

            {/* Social Media */}
            <div className="flex gap-3 mt-6">
              {[
                { label: "Instagram", icon: "📸", href: "#" },
                { label: "TikTok", icon: "🎵", href: "#" },
                { label: "WhatsApp", icon: "💬", href: "#" },
              ].map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  aria-label={social.label}
                  style={{
                    width: "40px",
                    height: "40px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    borderRadius: "var(--radius-sm)",
                    background: "var(--color-surface)",
                    border: "1px solid var(--color-border-subtle)",
                    fontSize: "1.1rem",
                    transition: "all var(--transition-fast)",
                  }}
                  className="hover:!border-[var(--color-gold)] hover:!bg-[var(--color-gold-glow)]"
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([group, links]) => (
            <div key={group}>
              <h3
                style={{
                  fontFamily: "var(--font-cinzel), serif",
                  fontSize: "0.85rem",
                  fontWeight: 600,
                  color: "var(--color-gold)",
                  letterSpacing: "0.1em",
                  textTransform: "uppercase",
                  marginBottom: "1rem",
                }}
              >
                {group}
              </h3>
              <ul className="flex flex-col gap-2">
                {links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      style={{
                        color: "var(--color-text-secondary)",
                        fontSize: "0.875rem",
                        transition: "color var(--transition-fast)",
                      }}
                      className="hover:!text-[var(--color-text-primary)]"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom bar */}
      <div className="divider-gold" />
      <div className="container-xl py-4 flex flex-col sm:flex-row items-center justify-between gap-2">
        <p style={{ color: "var(--color-text-muted)", fontSize: "0.8rem" }}>
          © {currentYear} Tarot Reader Bandung. Semua hak dilindungi.
        </p>
        <p style={{ color: "var(--color-text-muted)", fontSize: "0.8rem" }}>
          Made with ✦ for seekers of wisdom
        </p>
      </div>
    </footer>
  );
}
