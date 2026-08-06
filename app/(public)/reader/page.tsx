import type { Metadata } from "next";
import Badge from "@/components/ui/Badge";
import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";

export const metadata: Metadata = {
  title: "Daftar Reader",
  description: "Temukan tarot reader profesional sesuai spesialisasi kebutuhanmu.",
};

const readers = [
  {
    slug: "arya-wirawan",
    name: "Arya Wirawan",
    avatar: "🔮",
    bio: "Reader dengan pengalaman 5 tahun dalam pembacaan tarot Rider-Waite dan Thoth. Spesialis dalam isu cinta, hubungan, dan pengembangan diri.",
    specialties: ["Cinta & Relasi", "Karir", "Self-Growth"],
    rating: 4.9,
    sessions: 320,
    available: true,
    methods: ["chat", "voice", "video"],
  },
  {
    slug: "sari-dewi",
    name: "Sari Dewi",
    avatar: "🌙",
    bio: "Praktisi tarot dan spiritualitas yang menggabungkan astrologi dengan pembacaan kartu. Fokus pada perjalanan jiwa dan life path.",
    specialties: ["Spiritual", "Life Path", "Astrologi"],
    rating: 4.8,
    sessions: 215,
    available: true,
    methods: ["chat", "video"],
  },
  {
    slug: "reza-maulana",
    name: "Reza Maulana",
    avatar: "⭐",
    bio: "Reader berfokus pada aspek finansial dan karir. Menggunakan Celtic Cross spread untuk analisis mendalam tentang situasi profesional.",
    specialties: ["Keuangan", "Karir", "Bisnis"],
    rating: 4.7,
    sessions: 180,
    available: true,
    methods: ["chat", "voice"],
  },
  {
    slug: "maya-pratiwi",
    name: "Maya Pratiwi",
    avatar: "🌸",
    bio: "Spesialis tarot untuk penyembuhan emosional dan trauma. Menciptakan ruang aman untuk eksplorasi diri yang mendalam.",
    specialties: ["Healing", "Emosi", "Self-Love"],
    rating: 4.9,
    sessions: 145,
    available: false,
    methods: ["video"],
  },
];

const methodIcons: Record<string, string> = {
  chat: "💬",
  voice: "🎙️",
  video: "🎥",
};

export default function ReaderPage() {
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
          <Badge variant="purple" className="mb-4">
            Tim Reader Kami
          </Badge>
          <h1
            style={{
              fontFamily: "var(--font-cinzel), serif",
              fontSize: "clamp(2rem, 5vw, 3.5rem)",
              marginBottom: "1rem",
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
          </h1>
          <p
            style={{
              color: "var(--color-text-secondary)",
              maxWidth: "540px",
              margin: "0 auto",
              lineHeight: 1.8,
            }}
          >
            Pilih reader yang paling sesuai dengan kebutuhan dan energimu. Semua reader telah melalui kurasi ketat.
          </p>
        </div>
      </section>

      {/* Readers Grid */}
      <section className="section-padding">
        <div className="container-xl">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {readers.map((r) => (
              <Card key={r.slug} hover className="flex flex-col gap-5">
                {/* Top section */}
                <div className="flex items-start gap-4">
                  <div
                    style={{
                      width: "72px",
                      height: "72px",
                      borderRadius: "50%",
                      background: "var(--color-surface-hover)",
                      border: `2px solid ${r.available ? "var(--color-gold)" : "var(--color-border)"}`,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontSize: "2rem",
                      flexShrink: 0,
                    }}
                  >
                    {r.avatar}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 flex-wrap mb-1">
                      <h2
                        style={{
                          fontFamily: "var(--font-cinzel), serif",
                          fontSize: "1.15rem",
                        }}
                      >
                        {r.name}
                      </h2>
                      <Badge variant={r.available ? "success" : "default"}>
                        {r.available ? "● Tersedia" : "○ Penuh"}
                      </Badge>
                    </div>
                    <div style={{ color: "var(--color-gold)", fontSize: "0.875rem" }}>
                      ★ {r.rating} · {r.sessions} sesi selesai
                    </div>
                  </div>
                </div>

                {/* Bio */}
                <p style={{ color: "var(--color-text-secondary)", fontSize: "0.9rem", lineHeight: 1.7 }}>
                  {r.bio}
                </p>

                {/* Specialties */}
                <div className="flex flex-wrap gap-2">
                  {r.specialties.map((s) => (
                    <Badge key={s} variant="purple">{s}</Badge>
                  ))}
                </div>

                {/* Methods & CTA */}
                <div className="flex items-center justify-between flex-wrap gap-3 pt-2 border-t" style={{ borderColor: "var(--color-border-subtle)" }}>
                  <div className="flex gap-2">
                    {r.methods.map((m) => (
                      <span
                        key={m}
                        title={m}
                        style={{
                          padding: "4px 8px",
                          borderRadius: "var(--radius-sm)",
                          background: "var(--color-surface)",
                          fontSize: "1rem",
                          border: "1px solid var(--color-border-subtle)",
                        }}
                      >
                        {methodIcons[m]}
                      </span>
                    ))}
                  </div>
                  <Button
                    href={`/reader/${r.slug}`}
                    variant={r.available ? "gold" : "ghost"}
                    size="sm"
                    id={`view-reader-${r.slug}`}
                  >
                    {r.available ? "Lihat & Booking" : "Lihat Profil"}
                  </Button>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
