import type { Metadata } from "next";
import Badge from "@/components/ui/Badge";
import Button from "@/components/ui/Button";
import { notFound } from "next/navigation";

const readers: Record<string, {
  name: string;
  avatar: string;
  bio: string;
  longBio: string;
  specialties: string[];
  rating: number;
  sessions: number;
  available: boolean;
  methods: string[];
  experience: string;
}> = {
  "arya-wirawan": {
    name: "Arya Wirawan",
    avatar: "🔮",
    bio: "Reader dengan pengalaman 5 tahun dalam pembacaan tarot Rider-Waite dan Thoth.",
    longBio:
      "Arya mulai belajar tarot sejak 2019 dan telah membantu ratusan klien menemukan kejernihan dalam kehidupan mereka. Ia menggunakan pendekatan psikologis Jungian dalam interpretasi kartu, menggabungkan intuisi dengan analisis mendalam. Arya percaya bahwa tarot adalah cermin jiwa yang membantu kita mengenali pola tersembunyi dalam hidup.",
    specialties: ["Cinta & Relasi", "Karir", "Self-Growth"],
    rating: 4.9,
    sessions: 320,
    available: true,
    methods: ["chat", "voice", "video"],
    experience: "5 tahun",
  },
  "sari-dewi": {
    name: "Sari Dewi",
    avatar: "🌙",
    bio: "Praktisi tarot dan spiritualitas yang menggabungkan astrologi dengan pembacaan kartu.",
    longBio:
      "Sari adalah seorang penyembuh holistik yang menggabungkan tarot, astrologi, dan meditasi dalam setiap sesinya. Dengan latar belakang psikologi, ia menciptakan ruang yang aman dan penuh kasih untuk setiap klien. Spesialisasinya adalah membantu klien menemukan tujuan hidup dan life path mereka yang sejati.",
    specialties: ["Spiritual", "Life Path", "Astrologi"],
    rating: 4.8,
    sessions: 215,
    available: true,
    methods: ["chat", "video"],
    experience: "4 tahun",
  },
  "reza-maulana": {
    name: "Reza Maulana",
    avatar: "⭐",
    bio: "Reader berfokus pada aspek finansial dan karir.",
    longBio:
      "Reza memiliki latar belakang di bidang manajemen bisnis dan menggabungkan pengetahuan praktis dengan intuisi tarot untuk memberikan panduan yang actionable. Ia mengkhususkan diri dalam Celtic Cross spread untuk analisis situasi karir dan keuangan yang komprehensif.",
    specialties: ["Keuangan", "Karir", "Bisnis"],
    rating: 4.7,
    sessions: 180,
    available: true,
    methods: ["chat", "voice"],
    experience: "3 tahun",
  },
  "maya-pratiwi": {
    name: "Maya Pratiwi",
    avatar: "🌸",
    bio: "Spesialis tarot untuk penyembuhan emosional dan trauma.",
    longBio:
      "Maya adalah terapis dan tarot reader yang berfokus pada healing journey. Ia menciptakan ruang aman untuk eksplorasi emosi dan penyembuhan trauma melalui pendekatan yang lembut dan penuh empati. Sesi bersamanya sering digambarkan sebagai pengalaman transformatif yang mendalam.",
    specialties: ["Healing", "Emosi", "Self-Love"],
    rating: 4.9,
    sessions: 145,
    available: false,
    methods: ["video"],
    experience: "4 tahun",
  },
};

const methodLabels: Record<string, { icon: string; label: string }> = {
  chat: { icon: "💬", label: "Chat Reading" },
  voice: { icon: "🎙️", label: "Voice Reading" },
  video: { icon: "🎥", label: "Video Reading" },
};

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const reader = readers[slug];
  if (!reader) return { title: "Reader Tidak Ditemukan" };
  return {
    title: reader.name,
    description: reader.bio,
  };
}

export default async function ReaderDetailPage({ params }: Props) {
  const { slug } = await params;
  const reader = readers[slug];

  if (!reader) notFound();

  return (
    <div style={{ background: "var(--color-bg)" }}>
      <section
        className="section-padding"
        style={{
          background:
            "radial-gradient(ellipse 80% 50% at 50% 0%, rgba(124,58,237,0.15) 0%, transparent 70%), var(--color-bg-secondary)",
          borderBottom: "1px solid var(--color-border)",
        }}
      >
        <div className="container-xl max-w-3xl mx-auto">
          <div className="flex flex-col sm:flex-row gap-8 items-center sm:items-start">
            <div
              style={{
                width: "120px",
                height: "120px",
                borderRadius: "50%",
                background: "var(--color-surface-hover)",
                border: `3px solid ${reader.available ? "var(--color-gold)" : "var(--color-border)"}`,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "3.5rem",
                flexShrink: 0,
                boxShadow: reader.available ? "var(--shadow-gold)" : "none",
              }}
            >
              {reader.avatar}
            </div>

            <div className="flex-1 text-center sm:text-left">
              <div className="flex flex-wrap items-center gap-3 justify-center sm:justify-start mb-2">
                <h1
                  style={{
                    fontFamily: "var(--font-cinzel), serif",
                    fontSize: "clamp(1.6rem, 4vw, 2.2rem)",
                  }}
                >
                  {reader.name}
                </h1>
                <Badge variant={reader.available ? "success" : "default"}>
                  {reader.available ? "● Tersedia" : "○ Penuh"}
                </Badge>
              </div>
              <div style={{ color: "var(--color-gold)", fontSize: "0.9rem", marginBottom: "1rem" }}>
                ★ {reader.rating} · {reader.sessions} sesi · Pengalaman {reader.experience}
              </div>
              <div className="flex flex-wrap gap-2 justify-center sm:justify-start mb-4">
                {reader.specialties.map((s) => (
                  <Badge key={s} variant="purple">{s}</Badge>
                ))}
              </div>
              <p style={{ color: "var(--color-text-secondary)", lineHeight: 1.8 }}>
                {reader.longBio}
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-xl max-w-3xl mx-auto">
          <h2
            style={{
              fontFamily: "var(--font-cinzel), serif",
              fontSize: "1.4rem",
              marginBottom: "1.5rem",
            }}
          >
            Metode Konsultasi
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-10">
            {reader.methods.map((m) => (
              <div
                key={m}
                className="glass-card text-center p-6"
              >
                <div style={{ fontSize: "2rem", marginBottom: "0.5rem" }}>
                  {methodLabels[m].icon}
                </div>
                <div
                  style={{
                    fontFamily: "var(--font-cinzel), serif",
                    fontSize: "0.95rem",
                    color: "var(--color-text-primary)",
                  }}
                >
                  {methodLabels[m].label}
                </div>
              </div>
            ))}
          </div>

          <div
            className="glass-card p-8 text-center"
            style={{
              background: "radial-gradient(ellipse 80% 60% at 50% 50%, rgba(201,168,76,0.06) 0%, rgba(26,21,53,0.6) 100%)",
            }}
          >
            <h2
              style={{
                fontFamily: "var(--font-cinzel), serif",
                fontSize: "1.4rem",
                marginBottom: "0.75rem",
              }}
            >
              {reader.available ? `Booking Sesi dengan ${reader.name}` : "Reader Sedang Penuh"}
            </h2>
            <p style={{ color: "var(--color-text-secondary)", marginBottom: "1.5rem" }}>
              {reader.available
                ? "Pilih jadwal yang tersedia dan mulailah perjalanan wawasanmu."
                : "Reader ini sedang tidak tersedia. Cek reader lain atau hubungi kami."}
            </p>
            {reader.available ? (
              <Button href="/booking" variant="gold" size="lg" id={`book-${slug}`}>
                🔮 Booking Sesi Sekarang
              </Button>
            ) : (
              <Button href="/reader" variant="outline" size="lg">
                Lihat Reader Lain
              </Button>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
