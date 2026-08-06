import type { Metadata } from "next";
import Badge from "@/components/ui/Badge";
import Card from "@/components/ui/Card";
import Button from "@/components/ui/Button";

export const metadata: Metadata = { title: "Dashboard Member" };

const recentBookings = [
  { id: "BK001", service: "Deep Chat", reader: "Arya Wirawan", date: "2026-08-05", time: "15:00", status: "paid" },
  { id: "BK002", service: "Voice Basic", reader: "Sari Dewi", date: "2026-07-28", time: "10:30", status: "completed" },
  { id: "BK003", service: "Video Standard", reader: "Reza Maulana", date: "2026-07-20", time: "18:00", status: "completed" },
];

const statusBadge: Record<string, { label: string; variant: "success" | "gold" | "default" }> = {
  paid: { label: "Terkonfirmasi", variant: "gold" },
  completed: { label: "Selesai", variant: "success" },
  pending: { label: "Menunggu Bayar", variant: "default" },
  cancelled: { label: "Dibatalkan", variant: "default" },
};

export default function DashboardPage() {
  return (
    <div className="flex flex-col gap-8">
      <div>
        <h1 style={{ fontFamily: "var(--font-cinzel), serif", fontSize: "1.6rem", marginBottom: "0.25rem" }}>
          Selamat Datang ✦
        </h1>
        <p style={{ color: "var(--color-text-secondary)", fontSize: "0.9rem" }}>
          Kelola booking dan profil akun kamu di sini.
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: "Total Booking", value: "3", icon: "📅" },
          { label: "Sesi Selesai", value: "2", icon: "✅" },
          { label: "Upcoming", value: "1", icon: "🔮" },
          { label: "Review Diberikan", value: "2", icon: "⭐" },
        ].map((stat) => (
          <Card key={stat.label} className="text-center">
            <div style={{ fontSize: "1.75rem", marginBottom: "0.5rem" }}>{stat.icon}</div>
            <div style={{ fontFamily: "var(--font-cinzel), serif", fontSize: "1.5rem", color: "var(--color-gold)", fontWeight: 700 }}>
              {stat.value}
            </div>
            <div style={{ fontSize: "0.75rem", color: "var(--color-text-muted)", marginTop: "0.25rem" }}>
              {stat.label}
            </div>
          </Card>
        ))}
      </div>

      {/* Recent Bookings */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 style={{ fontFamily: "var(--font-cinzel), serif", fontSize: "1.1rem" }}>
            Booking Terbaru
          </h2>
          <Button href="/booking-saya" variant="ghost" size="sm">
            Lihat Semua →
          </Button>
        </div>

        <div className="flex flex-col gap-3">
          {recentBookings.map((b) => {
            const status = statusBadge[b.status];
            return (
              <Card key={b.id} className="flex flex-wrap items-center gap-4">
                <div style={{ fontFamily: "var(--font-cinzel), serif", fontSize: "0.8rem", color: "var(--color-text-muted)", minWidth: "60px" }}>
                  #{b.id}
                </div>
                <div className="flex-1 min-w-0">
                  <div style={{ fontSize: "0.9rem", fontWeight: 600 }}>{b.service}</div>
                  <div style={{ fontSize: "0.8rem", color: "var(--color-text-secondary)" }}>
                    {b.reader} · {new Date(b.date).toLocaleDateString("id-ID", { day: "numeric", month: "long" })} {b.time}
                  </div>
                </div>
                <Badge variant={status.variant}>{status.label}</Badge>
              </Card>
            );
          })}
        </div>
      </div>

      <Button href="/booking" variant="gold" size="md" className="w-fit">
        🔮 Booking Sesi Baru
      </Button>
    </div>
  );
}
