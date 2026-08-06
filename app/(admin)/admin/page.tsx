import type { Metadata } from "next";
import Card from "@/components/ui/Card";
import Badge from "@/components/ui/Badge";

export const metadata: Metadata = { title: "Admin Dashboard" };

const stats = [
  { label: "Total Booking", value: "48", change: "+12%", icon: "📅", trend: "up" },
  { label: "Pendapatan Bulan Ini", value: "Rp 6,2jt", change: "+8%", icon: "💰", trend: "up" },
  { label: "Reader Aktif", value: "4", change: "0%", icon: "🔮", trend: "neutral" },
  { label: "Klien Terdaftar", value: "31", change: "+5", icon: "👥", trend: "up" },
];

const recentBookings = [
  { id: "BK048", client: "Dewi S.", reader: "Arya Wirawan", service: "Deep Chat", status: "paid", amount: 135000 },
  { id: "BK047", client: "Budi K.", reader: "Sari Dewi", service: "Video Standard", status: "completed", amount: 175000 },
  { id: "BK046", client: "Rina M.", reader: "Reza Maulana", service: "Voice Basic", status: "paid", amount: 125000 },
  { id: "BK045", client: "Andi P.", reader: "Arya Wirawan", service: "Chat Starter", status: "completed", amount: 75000 },
  { id: "BK044", client: "Fitri N.", reader: "Maya Pratiwi", service: "Video VIP", status: "cancelled", amount: 299000 },
];

const statusConfig: Record<string, { label: string; variant: "success" | "gold" | "default" }> = {
  paid: { label: "Terkonfirmasi", variant: "gold" },
  completed: { label: "Selesai", variant: "success" },
  pending: { label: "Pending", variant: "default" },
  cancelled: { label: "Dibatalkan", variant: "default" },
};

function formatPrice(p: number) {
  return new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR", minimumFractionDigits: 0 }).format(p);
}

export default function AdminDashboardPage() {
  return (
    <div className="flex flex-col gap-8">
      <div>
        <h1 style={{ fontFamily: "var(--font-cinzel), serif", fontSize: "1.8rem", marginBottom: "0.25rem" }}>
          Dashboard
        </h1>
        <p style={{ color: "var(--color-text-muted)", fontSize: "0.875rem" }}>
          Ringkasan aktivitas platform Tarot Reader Bandung
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((s) => (
          <Card key={s.label}>
            <div style={{ fontSize: "1.75rem", marginBottom: "0.75rem" }}>{s.icon}</div>
            <div
              style={{
                fontFamily: "var(--font-cinzel), serif",
                fontSize: "1.4rem",
                fontWeight: 700,
                color: "var(--color-gold)",
                marginBottom: "0.25rem",
              }}
            >
              {s.value}
            </div>
            <div style={{ fontSize: "0.75rem", color: "var(--color-text-muted)", marginBottom: "0.5rem" }}>
              {s.label}
            </div>
            <span
              style={{
                fontSize: "0.75rem",
                color: s.trend === "up" ? "var(--color-success)" : "var(--color-text-muted)",
              }}
            >
              {s.trend === "up" ? "↑" : "→"} {s.change} bulan ini
            </span>
          </Card>
        ))}
      </div>

      {/* Recent Bookings */}
      <div>
        <h2 style={{ fontFamily: "var(--font-cinzel), serif", fontSize: "1.1rem", marginBottom: "1rem" }}>
          Booking Terbaru
        </h2>
        <div
          className="glass-card overflow-hidden"
          style={{ border: "1px solid var(--color-border)" }}
        >
          <table style={{ width: "100%", borderCollapse: "collapse" }}>
            <thead>
              <tr
                style={{
                  borderBottom: "1px solid var(--color-border-subtle)",
                  background: "var(--color-surface)",
                }}
              >
                {["ID", "Klien", "Reader", "Layanan", "Status", "Nominal"].map((h) => (
                  <th
                    key={h}
                    style={{
                      padding: "0.75rem 1rem",
                      textAlign: "left",
                      fontSize: "0.75rem",
                      color: "var(--color-text-muted)",
                      textTransform: "uppercase",
                      letterSpacing: "0.06em",
                      fontWeight: 600,
                    }}
                  >
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {recentBookings.map((b, i) => {
                const status = statusConfig[b.status];
                return (
                  <tr
                    key={b.id}
                    style={{
                      borderBottom:
                        i < recentBookings.length - 1
                          ? "1px solid var(--color-border-subtle)"
                          : "none",
                    }}
                  >
                    <td
                      style={{
                        padding: "0.875rem 1rem",
                        fontFamily: "var(--font-cinzel), serif",
                        fontSize: "0.8rem",
                        color: "var(--color-text-muted)",
                      }}
                    >
                      #{b.id}
                    </td>
                    <td style={{ padding: "0.875rem 1rem", fontSize: "0.875rem" }}>{b.client}</td>
                    <td style={{ padding: "0.875rem 1rem", fontSize: "0.875rem", color: "var(--color-text-secondary)" }}>
                      {b.reader}
                    </td>
                    <td style={{ padding: "0.875rem 1rem", fontSize: "0.875rem", color: "var(--color-text-secondary)" }}>
                      {b.service}
                    </td>
                    <td style={{ padding: "0.875rem 1rem" }}>
                      <Badge variant={status.variant}>{status.label}</Badge>
                    </td>
                    <td
                      style={{
                        padding: "0.875rem 1rem",
                        fontWeight: 600,
                        color: "var(--color-gold)",
                        fontSize: "0.875rem",
                      }}
                    >
                      {formatPrice(b.amount)}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
