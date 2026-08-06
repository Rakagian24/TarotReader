import Link from "next/link";

const adminNav = [
  { href: "/admin", label: "Dashboard", icon: "📊" },
  { href: "/admin/reader", label: "Kelola Reader", icon: "🔮" },
  { href: "/admin/booking", label: "Kelola Booking", icon: "📅" },
  { href: "/admin/layanan", label: "Kelola Layanan", icon: "💼" },
  { href: "/admin/blog", label: "Kelola Blog", icon: "✍️" },
];

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        background: "var(--color-bg)",
      }}
    >
      {/* Sidebar */}
      <aside
        style={{
          width: "240px",
          flexShrink: 0,
          background: "var(--color-bg-secondary)",
          borderRight: "1px solid var(--color-border-subtle)",
          display: "flex",
          flexDirection: "column",
        }}
      >
        {/* Brand */}
        <div
          style={{
            padding: "1.5rem",
            borderBottom: "1px solid var(--color-border-subtle)",
          }}
        >
          <div
            style={{
              fontFamily: "var(--font-cinzel), serif",
              fontSize: "1rem",
              fontWeight: 700,
              background: "var(--gradient-gold)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}
          >
            ✦ Admin Panel
          </div>
          <div style={{ fontSize: "0.75rem", color: "var(--color-text-muted)", marginTop: "2px" }}>
            Tarot Reader Bandung
          </div>
        </div>

        {/* Nav */}
        <nav style={{ padding: "1rem", flex: 1 }}>
          <div
            style={{
              fontSize: "0.65rem",
              color: "var(--color-text-muted)",
              textTransform: "uppercase",
              letterSpacing: "0.1em",
              marginBottom: "0.5rem",
              padding: "0 0.5rem",
            }}
          >
            Menu
          </div>
          <div className="flex flex-col gap-1">
            {adminNav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                style={{
                  padding: "0.625rem 0.75rem",
                  borderRadius: "var(--radius-sm)",
                  color: "var(--color-text-secondary)",
                  display: "flex",
                  alignItems: "center",
                  gap: "0.75rem",
                  fontSize: "0.875rem",
                  transition: "all var(--transition-fast)",
                }}
                className="hover:!text-[var(--color-text-primary)] hover:!bg-[var(--color-surface-hover)]"
              >
                <span>{item.icon}</span>
                {item.label}
              </Link>
            ))}
          </div>
        </nav>

        {/* Footer */}
        <div style={{ padding: "1rem", borderTop: "1px solid var(--color-border-subtle)" }}>
          <Link
            href="/"
            style={{
              fontSize: "0.8rem",
              color: "var(--color-text-muted)",
              display: "flex",
              alignItems: "center",
              gap: "0.5rem",
            }}
          >
            ← Kembali ke Website
          </Link>
        </div>
      </aside>

      {/* Main */}
      <main style={{ flex: 1, padding: "2rem", overflowY: "auto" }}>{children}</main>
    </div>
  );
}
