import type { Metadata } from "next";
import Badge from "@/components/ui/Badge";
import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";

export const metadata: Metadata = {
  title: "Paket & Harga",
  description:
    "Temukan paket konsultasi tarot yang sesuai kebutuhanmu. Harga transparan, kualitas terjamin.",
};

const packages = [
  {
    name: "Starter Chat",
    method: "chat",
    icon: "💬",
    duration: "30 menit",
    price: 75000,
    promo: false,
    features: [
      "1 topik pertanyaan",
      "3-5 kartu tarot",
      "Ringkasan tertulis",
      "Follow-up 1x via chat",
    ],
  },
  {
    name: "Deep Chat",
    method: "chat",
    icon: "💬",
    duration: "60 menit",
    price: 135000,
    promo: true,
    features: [
      "3 topik pertanyaan",
      "10 kartu tarot",
      "Ringkasan detail tertulis",
      "Follow-up 3x via chat",
      "Foto kartu yang ditarik",
    ],
  },
  {
    name: "Voice Basic",
    method: "voice",
    icon: "🎙️",
    duration: "45 menit",
    price: 125000,
    promo: false,
    features: [
      "2 topik pertanyaan",
      "5-7 kartu tarot",
      "Rekaman sesi tersedia",
      "Follow-up 2x via chat",
    ],
  },
  {
    name: "Voice Premium",
    method: "voice",
    icon: "🎙️",
    duration: "90 menit",
    price: 220000,
    promo: true,
    features: [
      "5 topik pertanyaan",
      "Full spread (15 kartu)",
      "Rekaman sesi tersedia",
      "Follow-up 7 hari via chat",
      "Panduan meditasi personal",
    ],
  },
  {
    name: "Video Standard",
    method: "video",
    icon: "🎥",
    duration: "60 menit",
    price: 175000,
    promo: false,
    features: [
      "3 topik pertanyaan",
      "7-10 kartu tarot",
      "Interaksi real-time",
      "Rekaman sesi tersedia",
      "Follow-up 3x via chat",
    ],
  },
  {
    name: "Video VIP",
    method: "video",
    icon: "🎥",
    duration: "90 menit",
    price: 299000,
    promo: false,
    features: [
      "Pertanyaan tak terbatas",
      "Full Celtic Cross spread",
      "Interaksi real-time",
      "Rekaman sesi tersedia",
      "Follow-up 14 hari",
      "Laporan PDF personal",
    ],
  },
];

const methodLabels: Record<string, string> = {
  chat: "Chat",
  voice: "Voice",
  video: "Video",
};

function formatPrice(price: number) {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    minimumFractionDigits: 0,
  }).format(price);
}

export default function HargaPage() {
  return (
    <div style={{ background: "var(--color-bg)" }}>
      {/* Header */}
      <section
        className="section-padding"
        style={{
          background:
            "radial-gradient(ellipse 80% 50% at 50% 0%, rgba(124,58,237,0.15) 0%, transparent 70%), var(--color-bg-secondary)",
          borderBottom: "1px solid var(--color-border)",
        }}
      >
        <div className="container-xl text-center">
          <Badge variant="gold" className="mb-4">
            Harga Transparan
          </Badge>
          <h1
            style={{
              fontFamily: "var(--font-cinzel), serif",
              fontSize: "clamp(2rem, 5vw, 3.5rem)",
              marginBottom: "1rem",
            }}
          >
            Paket &{" "}
            <span
              style={{
                background: "var(--gradient-gold)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              Harga
            </span>
          </h1>
          <p
            style={{
              color: "var(--color-text-secondary)",
              maxWidth: "540px",
              margin: "0 auto",
              lineHeight: 1.8,
            }}
          >
            Pilih paket yang sesuai dengan kebutuhan dan anggaranmu. Semua sesi bersifat privat dan rahasia.
          </p>
        </div>
      </section>

      {/* Packages */}
      <section className="section-padding">
        <div className="container-xl">
          {(["chat", "voice", "video"] as const).map((method) => {
            const methodPkgs = packages.filter((p) => p.method === method);
            return (
              <div key={method} className="mb-16 last:mb-0">
                <div className="flex items-center gap-3 mb-8">
                  <span style={{ fontSize: "1.5rem" }}>
                    {methodPkgs[0].icon}
                  </span>
                  <h2
                    style={{
                      fontFamily: "var(--font-cinzel), serif",
                      fontSize: "1.5rem",
                    }}
                  >
                    {methodLabels[method]} Reading
                  </h2>
                  <div className="flex-1 h-px" style={{ background: "var(--color-border)" }} />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {methodPkgs.map((pkg) => (
                    <Card
                      key={pkg.name}
                      hover
                      glow={pkg.promo}
                      className="relative flex flex-col"
                    >
                      {pkg.promo && (
                        <div
                          style={{
                            position: "absolute",
                            top: "16px",
                            right: "16px",
                          }}
                        >
                          <Badge variant="gold">🔥 Terlaris</Badge>
                        </div>
                      )}

                      <div className="mb-4">
                        <h3
                          style={{
                            fontFamily: "var(--font-cinzel), serif",
                            fontSize: "1.2rem",
                            marginBottom: "0.25rem",
                            color: pkg.promo
                              ? "var(--color-gold)"
                              : "var(--color-text-primary)",
                          }}
                        >
                          {pkg.name}
                        </h3>
                        <Badge variant="default">⏱ {pkg.duration}</Badge>
                      </div>

                      <div
                        style={{
                          fontSize: "2rem",
                          fontFamily: "var(--font-cinzel), serif",
                          fontWeight: 700,
                          color: "var(--color-gold)",
                          marginBottom: "1.25rem",
                        }}
                      >
                        {formatPrice(pkg.price)}
                      </div>

                      <ul className="flex flex-col gap-2 mb-6 flex-1">
                        {pkg.features.map((f) => (
                          <li
                            key={f}
                            style={{
                              color: "var(--color-text-secondary)",
                              fontSize: "0.875rem",
                              display: "flex",
                              alignItems: "center",
                              gap: "0.5rem",
                            }}
                          >
                            <span style={{ color: "var(--color-gold)" }}>✦</span>
                            {f}
                          </li>
                        ))}
                      </ul>

                      <Button
                        href="/booking"
                        variant={pkg.promo ? "gold" : "outline"}
                        size="md"
                        className="w-full"
                        id={`book-${pkg.name.toLowerCase().replace(/\s+/g, "-")}`}
                      >
                        Booking Paket Ini
                      </Button>
                    </Card>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* FAQ Mini */}
      <section
        className="section-padding"
        style={{ background: "var(--color-bg-secondary)" }}
      >
        <div className="container-xl max-w-2xl mx-auto text-center">
          <h2
            style={{
              fontFamily: "var(--font-cinzel), serif",
              fontSize: "1.6rem",
              marginBottom: "1rem",
            }}
          >
            Ada Pertanyaan?
          </h2>
          <p style={{ color: "var(--color-text-secondary)", marginBottom: "2rem" }}>
            Cek halaman FAQ kami atau hubungi langsung via WhatsApp.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Button href="/faq" variant="outline">
              Lihat FAQ
            </Button>
            <Button href="/kontak" variant="gold">
              Hubungi Kami
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
