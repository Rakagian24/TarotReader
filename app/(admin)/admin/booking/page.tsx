import type { Metadata } from "next";
import Card from "@/components/ui/Card";
import Badge from "@/components/ui/Badge";
import Button from "@/components/ui/Button";

export const metadata: Metadata = { title: "Kelola Booking — Admin" };

const bookings = [
  { id: "BK048", client: "Dewi S.", phone: "+62 812-xxx", reader: "Arya Wirawan", service: "Deep Chat", date: "2026-08-10", time: "15:00", status: "paid", amount: 135000 },
  { id: "BK047", client: "Budi K.", phone: "+62 813-xxx", reader: "Sari Dewi", service: "Video Standard", date: "2026-08-08", time: "10:30", status: "completed", amount: 175000 },
  { id: "BK046", client: "Rina M.", phone: "+62 814-xxx", reader: "Reza Maulana", service: "Voice Basic", date: "2026-08-07", time: "19:30", status: "paid", amount: 125000 },
  { id: "BK045", client: "Andi P.", phone: "+62 815-xxx", reader: "Arya Wirawan", service: "Chat Starter", date: "2026-08-05", time: "13:30", status: "completed", amount: 75000 },
  { id: "BK044", client: "Fitri N.", phone: "+62 816-xxx", reader: "Maya Pratiwi", service: "Video VIP", date: "2026-08-03", time: "18:00", status: "cancelled", amount: 299000 },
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

export default function AdminBookingPage() {
  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div>
          <h1 style={{ fontFamily: "var(--font-cinzel), serif", fontSize: "1.8rem", marginBottom: "0.25rem" }}>
            Kelola Booking
          </h1>
          <p style={{ color: "var(--color-text-muted)", fontSize: "0.875rem" }}>
            {bookings.length} booking ditemukan
          </p>
        </div>
        {/* Filter pills (static) */}
        <div className="flex flex-wrap gap-2">
          {["Semua", "Paid", "Selesai", "Pending", "Dibatalkan"].map((f, i) => (
            <button
              key={f}
              id={`filter-booking-${f.toLowerCase()}`}
              style={{
                padding: "0.4rem 1rem",
                borderRadius: "9999px",
                fontSize: "0.8rem",
                border: `1px solid ${i === 0 ? "var(--color-gold)" : "var(--color-border)"}`,
                background: i === 0 ? "var(--color-gold-glow)" : "transparent",
                color: i === 0 ? "var(--color-gold)" : "var(--color-text-secondary)",
                cursor: "pointer",
              }}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      <div className="flex flex-col gap-4">
        {bookings.map((b) => {
          const status = statusConfig[b.status];
          return (
            <Card key={b.id} className="flex flex-wrap items-center gap-4">
              <div style={{ fontFamily: "var(--font-cinzel), serif", fontSize: "0.8rem", color: "var(--color-text-muted)", minWidth: "60px" }}>
                #{b.id}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex flex-wrap items-center gap-2 mb-1">
                  <span style={{ fontWeight: 600, fontSize: "0.9rem" }}>{b.client}</span>
                  <span style={{ color: "var(--color-text-muted)", fontSize: "0.8rem" }}>{b.phone}</span>
                </div>
                <div style={{ color: "var(--color-text-secondary)", fontSize: "0.8rem" }}>
                  {b.service} · {b.reader}
                </div>
                <div style={{ color: "var(--color-text-muted)", fontSize: "0.8rem" }}>
                  {new Date(b.date).toLocaleDateString("id-ID", { weekday: "short", day: "numeric", month: "short" })} · {b.time} WIB
                </div>
              </div>
              <div className="flex items-center gap-4 flex-wrap">
                <Badge variant={status.variant}>{status.label}</Badge>
                <span style={{ fontWeight: 700, color: "var(--color-gold)", fontSize: "0.875rem" }}>
                  {formatPrice(b.amount)}
                </span>
                <Button variant="ghost" size="sm" id={`admin-booking-detail-${b.id}`}>
                  Detail
                </Button>
              </div>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
