import type { Metadata } from "next";
import Badge from "@/components/ui/Badge";
import Card from "@/components/ui/Card";
import Button from "@/components/ui/Button";

export const metadata: Metadata = { title: "Booking Saya" };

const bookings = [
  { id: "BK001", service: "Deep Chat", method: "chat", reader: "Arya Wirawan", date: "2026-08-05", time: "15:00", status: "paid", price: 135000 },
  { id: "BK002", service: "Voice Basic", method: "voice", reader: "Sari Dewi", date: "2026-07-28", time: "10:30", status: "completed", price: 125000 },
  { id: "BK003", service: "Video Standard", method: "video", reader: "Reza Maulana", date: "2026-07-20", time: "18:00", status: "completed", price: 175000 },
];

const statusConfig: Record<string, { label: string; variant: "success" | "gold" | "default" }> = {
  paid: { label: "Terkonfirmasi", variant: "gold" },
  completed: { label: "Selesai", variant: "success" },
  pending: { label: "Menunggu Bayar", variant: "default" },
  cancelled: { label: "Dibatalkan", variant: "default" },
};

const methodIcon: Record<string, string> = { chat: "💬", voice: "🎙️", video: "🎥" };

function formatPrice(p: number) {
  return new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR", minimumFractionDigits: 0 }).format(p);
}

export default function BookingSayaPage() {
  return (
    <div className="flex flex-col gap-6">
      <h1 style={{ fontFamily: "var(--font-cinzel), serif", fontSize: "1.6rem" }}>
        Booking Saya
      </h1>

      {bookings.map((b) => {
        const status = statusConfig[b.status];
        return (
          <Card key={b.id} className="flex flex-col gap-4">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <div className="flex items-center gap-2 flex-wrap mb-1">
                  <span style={{ fontSize: "1.2rem" }}>{methodIcon[b.method]}</span>
                  <h2 style={{ fontFamily: "var(--font-cinzel), serif", fontSize: "1rem" }}>{b.service}</h2>
                  <Badge variant={status.variant}>{status.label}</Badge>
                </div>
                <div style={{ color: "var(--color-text-secondary)", fontSize: "0.85rem" }}>
                  Reader: <strong style={{ color: "var(--color-text-primary)" }}>{b.reader}</strong>
                </div>
                <div style={{ color: "var(--color-text-secondary)", fontSize: "0.85rem" }}>
                  {new Date(b.date).toLocaleDateString("id-ID", { weekday: "long", day: "numeric", month: "long", year: "numeric" })} · {b.time} WIB
                </div>
              </div>
              <div style={{ fontFamily: "var(--font-cinzel), serif", fontSize: "1.1rem", color: "var(--color-gold)", fontWeight: 700 }}>
                {formatPrice(b.price)}
              </div>
            </div>

            {(b.status === "paid" || b.status === "completed") && (
              <div
                className="flex flex-wrap gap-3 pt-3"
                style={{ borderTop: "1px solid var(--color-border-subtle)" }}
              >
                {b.status === "paid" && (
                  <Button variant="outline" size="sm" id={`reschedule-${b.id}`}>
                    📅 Reschedule
                  </Button>
                )}
                {b.status === "completed" && (
                  <Button variant="gold" size="sm" id={`review-${b.id}`}>
                    ⭐ Beri Review
                  </Button>
                )}
                <Button variant="ghost" size="sm" id={`detail-${b.id}`}>
                  Lihat Detail
                </Button>
              </div>
            )}
          </Card>
        );
      })}

      {bookings.length === 0 && (
        <div className="glass-card p-12 text-center">
          <div style={{ fontSize: "3rem", marginBottom: "1rem" }}>🔮</div>
          <h2 style={{ fontFamily: "var(--font-cinzel), serif", fontSize: "1.1rem", marginBottom: "0.5rem" }}>
            Belum ada booking
          </h2>
          <p style={{ color: "var(--color-text-secondary)", marginBottom: "1.5rem" }}>
            Mulai perjalananmu dengan booking sesi pertama
          </p>
          <Button href="/booking" variant="gold">
            Booking Sekarang
          </Button>
        </div>
      )}
    </div>
  );
}
