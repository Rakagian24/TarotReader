import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Link from "next/link";

const memberNav = [
  { href: "/dashboard", label: "Dashboard", icon: "🏠" },
  { href: "/booking-saya", label: "Booking Saya", icon: "📅" },
  { href: "/profil", label: "Profil", icon: "👤" },
];

export default function MemberLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Navbar />
      <div className="flex-1" style={{ background: "var(--color-bg)" }}>
        <div className="container-xl py-8">
          <div className="flex flex-col md:flex-row gap-8">
            {/* Sidebar */}
            <aside style={{ minWidth: "200px" }}>
              <nav className="flex flex-col gap-1">
                {memberNav.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    style={{
                      padding: "0.75rem 1rem",
                      borderRadius: "var(--radius-sm)",
                      color: "var(--color-text-secondary)",
                      display: "flex",
                      alignItems: "center",
                      gap: "0.75rem",
                      fontSize: "0.9rem",
                      transition: "all var(--transition-fast)",
                    }}
                    className="hover:!text-[var(--color-text-primary)] hover:!bg-[var(--color-surface-hover)]"
                  >
                    <span>{item.icon}</span>
                    {item.label}
                  </Link>
                ))}
              </nav>
            </aside>
            {/* Content */}
            <main className="flex-1 min-w-0">{children}</main>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
}
