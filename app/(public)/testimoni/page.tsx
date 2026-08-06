import type { Metadata } from "next";
import Badge from "@/components/ui/Badge";
import Card from "@/components/ui/Card";

export const metadata: Metadata = {
  title: "Testimoni",
  description: "Baca pengalaman nyata klien Tarot Reader Bandung.",
};

const testimonials = [
  { name: "Anisa R.", service: "Voice Reading", reader: "Arya Wirawan", rating: 5, text: "Pembacaan sangat akurat dan membantu saya mengambil keputusan besar di karir. Mas Arya sangat profesional dan peka terhadap situasi saya." },
  { name: "Budi S.", service: "Video Reading", reader: "Sari Dewi", rating: 5, text: "Awalnya skeptis, tapi hasilnya bikin saya tercengang. Sesi video dengan Sari sangat nyaman dan penuh insight yang saya butuhkan." },
  { name: "Citra M.", service: "Chat Reading", reader: "Arya Wirawan", rating: 5, text: "Sudah 3x booking, selalu puas. Insight tentang hubungan saya sangat membantu dan relevan dengan situasi nyata." },
  { name: "Diana P.", service: "Video Reading", reader: "Maya Pratiwi", rating: 5, text: "Sesi healing tarot bersama Maya benar-benar mengubah perspektif saya. Sangat direkomendasikan untuk yang sedang healing." },
  { name: "Eko W.", service: "Voice Reading", reader: "Reza Maulana", rating: 5, text: "Saya tanya soal karir dan investasi. Reza memberikan pandangan yang sangat praktikal dan ternyata terbukti tepat!" },
  { name: "Fitri A.", service: "Chat Reading", reader: "Sari Dewi", rating: 4, text: "Pembacaan life path sangat mendalam. Sari mampu melihat hal-hal yang saya sendiri belum sadari. Luar biasa!" },
  { name: "Gita N.", service: "Video Reading", reader: "Arya Wirawan", rating: 5, text: "Sangat recommended! Tarot bukan soal ramalan, tapi soal memahami diri sendiri. Arya membantu saya melihat itu dengan jelas." },
  { name: "Hendra K.", service: "Voice Reading", reader: "Reza Maulana", rating: 5, text: "Konsultasi bisnis via tarot ternyata works! Reza memberi perspektif yang segar tentang situasi usaha saya." },
  { name: "Indah S.", service: "Chat Reading", reader: "Maya Pratiwi", rating: 5, text: "Maya sangat empatik dan sabar. Sesi healing-nya membantu saya move on dari hubungan yang toxic." },
];

export default function TestimoniPage() {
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
        <div className="container-xl text-center">
          <Badge variant="gold" className="mb-4">Testimoni</Badge>
          <h1
            style={{
              fontFamily: "var(--font-cinzel), serif",
              fontSize: "clamp(2rem, 5vw, 3.5rem)",
              marginBottom: "1rem",
            }}
          >
            Pengalaman{" "}
            <span
              style={{
                background: "var(--gradient-gold)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              Nyata Klien
            </span>
          </h1>
          <p style={{ color: "var(--color-text-secondary)", maxWidth: "500px", margin: "0 auto" }}>
            {testimonials.length}+ ulasan nyata dari klien yang telah merasakan manfaat sesi tarot bersama kami.
          </p>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-xl">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {testimonials.map((t, i) => (
              <Card key={i} className="flex flex-col gap-4">
                <div style={{ color: "var(--color-gold)", fontSize: "1.1rem" }}>
                  {"★".repeat(t.rating)}{"☆".repeat(5 - t.rating)}
                </div>
                <p
                  style={{
                    color: "var(--color-text-secondary)",
                    lineHeight: 1.75,
                    fontSize: "0.9rem",
                    fontStyle: "italic",
                    flexGrow: 1,
                  }}
                >
                  &ldquo;{t.text}&rdquo;
                </p>
                <div
                  className="flex items-end justify-between"
                  style={{ borderTop: "1px solid var(--color-border-subtle)", paddingTop: "0.75rem" }}
                >
                  <div>
                    <div style={{ fontFamily: "var(--font-cinzel), serif", fontSize: "0.9rem" }}>
                      {t.name}
                    </div>
                    <div style={{ fontSize: "0.75rem", color: "var(--color-text-muted)" }}>
                      bersama {t.reader}
                    </div>
                  </div>
                  <Badge variant="default">{t.service}</Badge>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
