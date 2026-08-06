import type { Metadata } from "next";
import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";
import Badge from "@/components/ui/Badge";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Konsultasi Tarot Online Profesional — Tarot Reader Bandung",
  description:
    "Platform pembacaan tarot online terpercaya. Booking sesi dengan reader berpengalaman, dapatkan insight mendalam untuk cinta, karir, dan kehidupan Anda.",
};

const services = [
  {
    icon: "💬",
    title: "Chat Reading",
    desc: "Konsultasi via teks, fleksibel dan privat",
    duration: "30–60 menit",
    from: "Rp 75.000",
  },
  {
    icon: "🎙️",
    title: "Voice Reading",
    desc: "Sesi suara untuk pengalaman lebih personal",
    duration: "45–90 menit",
    from: "Rp 125.000",
  },
  {
    icon: "🎥",
    title: "Video Reading",
    desc: "Tatap muka virtual, interaksi langsung",
    duration: "60–90 menit",
    from: "Rp 175.000",
  },
];

const featuredReaders = [
  {
    name: "Arya Wirawan",
    specialty: ["Cinta & Relasi", "Karir"],
    rating: 4.9,
    sessions: 320,
    avatar: "🔮",
  },
  {
    name: "Sari Dewi",
    specialty: ["Spiritual", "Life Path"],
    rating: 4.8,
    sessions: 215,
    avatar: "🌙",
  },
  {
    name: "Reza Maulana",
    specialty: ["Keuangan", "Karir"],
    rating: 4.7,
    sessions: 180,
    avatar: "⭐",
  },
];

const testimonials = [
  {
    name: "Anisa R.",
    text: "Pembacaan sangat akurat dan membantu saya mengambil keputusan besar di karir. Reader sangat profesional!",
    rating: 5,
    service: "Voice Reading",
  },
  {
    name: "Budi S.",
    text: "Awalnya skeptis, tapi hasilnya bikin saya tercengang. Sesi video sangat nyaman dan readernya sabar.",
    rating: 5,
    service: "Video Reading",
  },
  {
    name: "Citra M.",
    text: "Sudah 3x booking, selalu puas. Insight tentang hubungan saya sangat membantu!",
    rating: 5,
    service: "Chat Reading",
  },
];

export default function LandingPage() {
  return (
    <div style={{ background: "var(--color-bg)" }}>
      {/* ── HERO ── */}
      <section
        style={{
          position: "relative",
          minHeight: "100vh",
          display: "flex",
          alignItems: "center",
          overflow: "hidden",
          background:
            "radial-gradient(ellipse 80% 60% at 50% 0%, rgba(124,58,237,0.18) 0%, transparent 70%), radial-gradient(ellipse 60% 40% at 80% 100%, rgba(201,168,76,0.08) 0%, transparent 70%), var(--color-bg)",
        }}
      >
        {/* Decorative orbs */}
        <div
          aria-hidden
          style={{
            position: "absolute",
            top: "10%",
            left: "5%",
            width: "400px",
            height: "400px",
            borderRadius: "50%",
            background: "radial-gradient(circle, rgba(124,58,237,0.12) 0%, transparent 70%)",
            filter: "blur(40px)",
            pointerEvents: "none",
          }}
        />
        <div
          aria-hidden
          style={{
            position: "absolute",
            bottom: "15%",
            right: "8%",
            width: "300px",
            height: "300px",
            borderRadius: "50%",
            background: "radial-gradient(circle, rgba(201,168,76,0.1) 0%, transparent 70%)",
            filter: "blur(40px)",
            pointerEvents: "none",
          }}
        />

        <div className="container-xl section-padding w-full">
          <div className="flex flex-col items-center text-center max-w-4xl mx-auto gap-8">
            <Badge variant="gold" className="animate-fade-in">
              ✦ Platform Tarot Online #1 di Bandung
            </Badge>

            <h1
              className="animate-fade-in-up"
              style={{
                fontFamily: "var(--font-cinzel), serif",
                fontSize: "clamp(2.4rem, 6vw, 4.5rem)",
                fontWeight: 700,
                lineHeight: 1.15,
                letterSpacing: "-0.01em",
                animationDelay: "100ms",
                opacity: 0,
                animationFillMode: "forwards",
              }}
            >
              Temukan{" "}
              <span
                style={{
                  background: "var(--gradient-gold)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                Jawaban
              </span>{" "}
              dari Perjalanan Hidup Anda
            </h1>

            <p
              className="animate-fade-in-up delay-200"
              style={{
                fontSize: "clamp(1rem, 2.5vw, 1.25rem)",
                color: "var(--color-text-secondary)",
                maxWidth: "600px",
                lineHeight: 1.8,
                opacity: 0,
                animationFillMode: "forwards",
              }}
            >
              Konsultasi tarot online dengan reader profesional dan berpengalaman.
              Dapatkan insight mendalam untuk cinta, karir, spiritualitas, dan masa depan Anda.
            </p>

            <div
              className="animate-fade-in-up delay-300 flex flex-wrap justify-center gap-4"
              style={{ opacity: 0, animationFillMode: "forwards" }}
            >
              <Button href="/booking" variant="gold" size="lg">
                🔮 Booking Sesi Sekarang
              </Button>
              <Button href="/reader" variant="outline" size="lg">
                Lihat Reader Kami
              </Button>
            </div>

            {/* Stats */}
            <div
              className="animate-fade-in-up delay-400 flex flex-wrap justify-center gap-8 pt-6"
              style={{ opacity: 0, animationFillMode: "forwards" }}
            >
              {[
                { value: "500+", label: "Sesi Selesai" },
                { value: "15+", label: "Reader Aktif" },
                { value: "4.9★", label: "Rating Rata-Rata" },
                { value: "100%", label: "Privat & Aman" },
              ].map((stat) => (
                <div key={stat.label} className="text-center">
                  <div
                    style={{
                      fontFamily: "var(--font-cinzel), serif",
                      fontSize: "1.75rem",
                      fontWeight: 700,
                      color: "var(--color-gold)",
                    }}
                  >
                    {stat.value}
                  </div>
                  <div
                    style={{
                      fontSize: "0.8rem",
                      color: "var(--color-text-muted)",
                      textTransform: "uppercase",
                      letterSpacing: "0.08em",
                    }}
                  >
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom fade */}
        <div
          aria-hidden
          style={{
            position: "absolute",
            bottom: 0,
            left: 0,
            right: 0,
            height: "120px",
            background: "linear-gradient(transparent, var(--color-bg))",
            pointerEvents: "none",
          }}
        />
      </section>

      {/* ── LAYANAN ── */}
      <section className="section-padding">
        <div className="container-xl">
          <div className="text-center mb-14">
            <Badge variant="purple" className="mb-4">
              Metode Konsultasi
            </Badge>
            <h2
              style={{
                fontFamily: "var(--font-cinzel), serif",
                fontSize: "clamp(1.8rem, 4vw, 2.8rem)",
                marginBottom: "1rem",
              }}
            >
              Pilih Cara{" "}
              <span
                style={{
                  background: "var(--gradient-gold)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                Terbaikmu
              </span>
            </h2>
            <p style={{ color: "var(--color-text-secondary)", maxWidth: "500px", margin: "0 auto" }}>
              Tiga metode konsultasi yang nyaman dan fleksibel sesuai kebutuhanmu
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {services.map((s, i) => (
              <Card key={s.title} hover glow={i === 1} className="text-center group">
                <div
                  style={{
                    fontSize: "3rem",
                    marginBottom: "1rem",
                    display: "block",
                  }}
                  className="animate-float"
                >
                  {s.icon}
                </div>
                <h3
                  style={{
                    fontFamily: "var(--font-cinzel), serif",
                    fontSize: "1.2rem",
                    marginBottom: "0.5rem",
                    color: i === 1 ? "var(--color-gold)" : "var(--color-text-primary)",
                  }}
                >
                  {s.title}
                </h3>
                <p style={{ color: "var(--color-text-secondary)", fontSize: "0.9rem", marginBottom: "1rem" }}>
                  {s.desc}
                </p>
                <div className="flex justify-center gap-4 mb-4">
                  <Badge variant="default">⏱ {s.duration}</Badge>
                  <Badge variant="gold">Mulai {s.from}</Badge>
                </div>
                <Button href="/harga" variant={i === 1 ? "gold" : "outline"} size="sm" className="w-full">
                  Lihat Paket
                </Button>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* ── FEATURED READERS ── */}
      <section
        className="section-padding"
        style={{ background: "var(--color-bg-secondary)" }}
      >
        <div className="container-xl">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-12 gap-4">
            <div>
              <Badge variant="gold" className="mb-4">Reader Unggulan</Badge>
              <h2
                style={{
                  fontFamily: "var(--font-cinzel), serif",
                  fontSize: "clamp(1.8rem, 4vw, 2.4rem)",
                }}
              >
                Temui{" "}
                <span
                  style={{
                    background: "var(--gradient-gold)",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                    backgroundClip: "text",
                  }}
                >
                  Para Reader
                </span>
              </h2>
            </div>
            <Button href="/reader" variant="outline" size="sm">
              Lihat Semua →
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {featuredReaders.map((r) => (
              <Card key={r.name} hover className="flex flex-col">
                <div className="flex items-center gap-4 mb-4">
                  <div
                    style={{
                      width: "60px",
                      height: "60px",
                      borderRadius: "50%",
                      background: "var(--color-surface-hover)",
                      border: "2px solid var(--color-border)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontSize: "1.8rem",
                      flexShrink: 0,
                    }}
                  >
                    {r.avatar}
                  </div>
                  <div>
                    <h3
                      style={{
                        fontFamily: "var(--font-cinzel), serif",
                        fontSize: "1rem",
                        marginBottom: "0.25rem",
                      }}
                    >
                      {r.name}
                    </h3>
                    <div style={{ color: "var(--color-gold)", fontSize: "0.85rem" }}>
                      ★ {r.rating} · {r.sessions} sesi
                    </div>
                  </div>
                </div>
                <div className="flex flex-wrap gap-2 mb-4">
                  {r.specialty.map((s) => (
                    <Badge key={s} variant="purple">
                      {s}
                    </Badge>
                  ))}
                </div>
                <Button href={`/reader`} variant="outline" size="sm" className="mt-auto">
                  Lihat Profil
                </Button>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* ── CARA BOOKING ── */}
      <section className="section-padding">
        <div className="container-xl">
          <div className="text-center mb-14">
            <Badge variant="gold" className="mb-4">Cara Booking</Badge>
            <h2
              style={{
                fontFamily: "var(--font-cinzel), serif",
                fontSize: "clamp(1.8rem, 4vw, 2.4rem)",
              }}
            >
              Mudah & Cepat dalam{" "}
              <span
                style={{
                  background: "var(--gradient-gold)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                4 Langkah
              </span>
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { step: "01", icon: "🎴", title: "Pilih Layanan", desc: "Tentukan metode & paket yang sesuai kebutuhanmu" },
              { step: "02", icon: "👁️", title: "Pilih Reader", desc: "Pilih reader sesuai spesialisasi & jadwal tersedia" },
              { step: "03", icon: "📅", title: "Booking Jadwal", desc: "Pilih slot waktu yang paling nyaman untukmu" },
              { step: "04", icon: "✨", title: "Sesi Dimulai", desc: "Bayar & dapatkan konfirmasi. Sesi siap dimulai!" },
            ].map((item, i) => (
              <div key={item.step} className="relative">
                {i < 3 && (
                  <div
                    aria-hidden
                    style={{
                      position: "absolute",
                      top: "28px",
                      right: "-24px",
                      width: "48px",
                      height: "1px",
                      background: "var(--color-border)",
                      display: "none",
                    }}
                    className="lg:!block"
                  />
                )}
                <Card className="text-center h-full">
                  <div
                    style={{
                      fontFamily: "var(--font-cinzel), serif",
                      fontSize: "0.75rem",
                      color: "var(--color-gold)",
                      letterSpacing: "0.1em",
                      marginBottom: "0.75rem",
                    }}
                  >
                    {item.step}
                  </div>
                  <div style={{ fontSize: "2.5rem", marginBottom: "0.75rem" }}>{item.icon}</div>
                  <h3
                    style={{
                      fontFamily: "var(--font-cinzel), serif",
                      fontSize: "1rem",
                      marginBottom: "0.5rem",
                    }}
                  >
                    {item.title}
                  </h3>
                  <p style={{ color: "var(--color-text-secondary)", fontSize: "0.875rem", lineHeight: 1.6 }}>
                    {item.desc}
                  </p>
                </Card>
              </div>
            ))}
          </div>

          <div className="text-center mt-10">
            <Button href="/booking" variant="gold" size="lg">
              🔮 Mulai Booking Sekarang
            </Button>
          </div>
        </div>
      </section>

      {/* ── TESTIMONI ── */}
      <section
        className="section-padding"
        style={{ background: "var(--color-bg-secondary)" }}
      >
        <div className="container-xl">
          <div className="text-center mb-12">
            <Badge variant="gold" className="mb-4">Testimoni</Badge>
            <h2
              style={{
                fontFamily: "var(--font-cinzel), serif",
                fontSize: "clamp(1.8rem, 4vw, 2.4rem)",
              }}
            >
              Kata Mereka yang{" "}
              <span
                style={{
                  background: "var(--gradient-gold)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                Sudah Merasakan
              </span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((t) => (
              <Card key={t.name} className="flex flex-col gap-4">
                <div style={{ color: "var(--color-gold)", fontSize: "1.25rem" }}>
                  {"★".repeat(t.rating)}
                </div>
                <p
                  style={{
                    color: "var(--color-text-secondary)",
                    lineHeight: 1.7,
                    fontSize: "0.9rem",
                    fontStyle: "italic",
                    flexGrow: 1,
                  }}
                >
                  &ldquo;{t.text}&rdquo;
                </p>
                <div className="flex items-center justify-between">
                  <div
                    style={{
                      fontFamily: "var(--font-cinzel), serif",
                      fontSize: "0.9rem",
                      color: "var(--color-text-primary)",
                    }}
                  >
                    {t.name}
                  </div>
                  <Badge variant="default">{t.service}</Badge>
                </div>
              </Card>
            ))}
          </div>

          <div className="text-center mt-8">
            <Button href="/testimoni" variant="outline" size="sm">
              Lihat Semua Testimoni →
            </Button>
          </div>
        </div>
      </section>

      {/* ── CTA BOTTOM ── */}
      <section className="section-padding">
        <div className="container-xl">
          <div
            className="glass-card text-center p-12 md:p-20 relative overflow-hidden"
            style={{
              background: "radial-gradient(ellipse 80% 60% at 50% 50%, rgba(124,58,237,0.15) 0%, rgba(26,21,53,0.6) 100%)",
              border: "1px solid var(--color-border)",
            }}
          >
            <div
              aria-hidden
              style={{
                position: "absolute",
                inset: 0,
                background: "radial-gradient(circle at 50% 0%, rgba(201,168,76,0.08) 0%, transparent 60%)",
                pointerEvents: "none",
              }}
            />
            <Badge variant="gold" className="mb-6 relative z-10">
              ✦ Mulai Perjalananmu
            </Badge>
            <h2
              className="relative z-10"
              style={{
                fontFamily: "var(--font-cinzel), serif",
                fontSize: "clamp(1.8rem, 4vw, 3rem)",
                marginBottom: "1.5rem",
              }}
            >
              Siap Untuk Mendapat{" "}
              <span
                style={{
                  background: "var(--gradient-gold)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                Insight Mendalam?
              </span>
            </h2>
            <p
              className="relative z-10"
              style={{
                color: "var(--color-text-secondary)",
                maxWidth: "500px",
                margin: "0 auto 2rem",
                lineHeight: 1.8,
              }}
            >
              Bergabunglah dengan ratusan klien yang telah menemukan jawaban dan kejelasan melalui sesi tarot bersama kami.
            </p>
            <div className="relative z-10 flex flex-wrap justify-center gap-4">
              <Button href="/booking" variant="gold" size="lg">
                🔮 Booking Sesi Sekarang
              </Button>
              <Button href="/kontak" variant="outline" size="lg">
                Hubungi Kami
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
