import type { Metadata } from "next";
import Badge from "@/components/ui/Badge";
import Button from "@/components/ui/Button";
import { notFound } from "next/navigation";

const posts: Record<string, {
  title: string;
  category: string;
  date: string;
  readTime: string;
  author: string;
  cover: string;
  content: string;
}> = {
  "mengenal-major-arcana": {
    title: "Mengenal 22 Kartu Major Arcana dan Maknanya",
    category: "Edukasi Tarot",
    date: "2026-07-28",
    readTime: "8 menit",
    author: "Arya Wirawan",
    cover: "🎴",
    content: `
Major Arcana adalah 22 kartu paling kuat dan berpengaruh dalam deck tarot standar 78 kartu. 
Berbeda dengan Minor Arcana yang berfokus pada peristiwa sehari-hari, Major Arcana menggambarkan 
tema-tema besar dalam perjalanan hidup manusia.

## The Fool's Journey

Kartu-kartu Major Arcana sering diinterpretasikan sebagai "The Fool's Journey" — perjalanan jiwa 
dari ketidaktahuan menuju kebijaksanaan. The Fool (0) memulai perjalanan tanpa beban prasangka, 
dan satu per satu bertemu dengan archetype-archetype besar kehidupan.

## Kartu 0-7: Dunia Luar

**The Fool (0)** — Awal baru, kepercayaan, petualangan
**The Magician (I)** — Kemauan, kekuatan, manifestasi
**The High Priestess (II)** — Intuisi, kebijaksanaan tersembunyi
**The Empress (III)** — Kelimpahan, kesuburan, alam
**The Emperor (IV)** — Otoritas, struktur, stabilitas
**The Hierophant (V)** — Tradisi, keyakinan, pendidikan
**The Lovers (VI)** — Cinta, pilihan, nilai-nilai
**The Chariot (VII)** — Kemenangan, tekad, kontrol

## Kartu 8-14: Dunia Dalam

**Strength (VIII)** — Keberanian, kesabaran, belas kasih
**The Hermit (IX)** — Introspeksi, pencarian, bimbingan
**Wheel of Fortune (X)** — Siklus, nasib, perubahan
**Justice (XI)** — Keadilan, kebenaran, keseimbangan
**The Hanged Man (XII)** — Perspektif baru, pengorbanan, pause
**Death (XIII)** — Transformasi, perubahan besar, akhir & awal
**Temperance (XIV)** — Keseimbangan, moderasi, kesabaran

## Kartu 15-21: Penguasaan

**The Devil (XV)** — Keterikatan, materialisme, pola
**The Tower (XVI)** — Perubahan mendadak, kehancuran, wahyu
**The Star (XVII)** — Harapan, inspirasi, ketenangan
**The Moon (XVIII)** — Ilusi, ketakutan, bawah sadar
**The Sun (XIX)** — Kebahagiaan, vitalitas, keberhasilan
**Judgement (XX)** — Refleksi, kebangkitan, evaluasi
**The World (XXI)** — Penyelesaian, integrasi, pencapaian
    `,
  },
};

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = posts[slug];
  if (!post) return { title: "Artikel Tidak Ditemukan" };
  return {
    title: post.title,
    description: post.content.substring(0, 160).replace(/\n/g, " ").trim(),
  };
}

export default async function BlogDetailPage({ params }: Props) {
  const { slug } = await params;
  const post = posts[slug];

  if (!post) notFound();

  const paragraphs = post.content.trim().split("\n\n").filter(Boolean);

  return (
    <div style={{ background: "var(--color-bg)" }}>
      {/* Hero */}
      <section
        className="section-padding"
        style={{
          background:
            "radial-gradient(ellipse 80% 50% at 50% 0%, rgba(124,58,237,0.15) 0%, transparent 70%), var(--color-bg-secondary)",
          borderBottom: "1px solid var(--color-border)",
        }}
      >
        <div className="container-xl max-w-3xl mx-auto text-center">
          <div style={{ fontSize: "4rem", marginBottom: "1.5rem" }}>{post.cover}</div>
          <Badge variant="purple" className="mb-4">{post.category}</Badge>
          <h1
            style={{
              fontFamily: "var(--font-cinzel), serif",
              fontSize: "clamp(1.6rem, 4vw, 2.4rem)",
              marginBottom: "1.25rem",
              lineHeight: 1.3,
            }}
          >
            {post.title}
          </h1>
          <div className="flex flex-wrap items-center justify-center gap-4" style={{ color: "var(--color-text-muted)", fontSize: "0.85rem" }}>
            <span>✍ {post.author}</span>
            <span>·</span>
            <span>
              {new Date(post.date).toLocaleDateString("id-ID", {
                day: "numeric", month: "long", year: "numeric",
              })}
            </span>
            <span>·</span>
            <span>⏱ {post.readTime}</span>
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="section-padding">
        <div className="container-xl max-w-3xl mx-auto">
          <div
            className="flex flex-col gap-5"
            style={{ color: "var(--color-text-secondary)", lineHeight: 1.9, fontSize: "0.95rem" }}
          >
            {paragraphs.map((para, i) => {
              if (para.startsWith("## ")) {
                return (
                  <h2
                    key={i}
                    style={{
                      fontFamily: "var(--font-cinzel), serif",
                      fontSize: "1.3rem",
                      color: "var(--color-gold)",
                      marginTop: "1rem",
                    }}
                  >
                    {para.replace("## ", "")}
                  </h2>
                );
              }
              if (para.startsWith("**") && para.includes("—")) {
                const [term, ...def] = para.split(" — ");
                return (
                  <div key={i} style={{ display: "flex", gap: "0.5rem" }}>
                    <span style={{ color: "var(--color-gold)", fontWeight: 600, flexShrink: 0 }}>
                      {term.replace(/\*\*/g, "")}
                    </span>
                    <span>— {def.join(" — ")}</span>
                  </div>
                );
              }
              return <p key={i}>{para}</p>;
            })}
          </div>

          {/* CTA */}
          <div
            className="glass-card p-8 text-center mt-12"
            style={{
              background: "radial-gradient(ellipse 80% 60% at 50% 50%, rgba(201,168,76,0.06) 0%, rgba(26,21,53,0.6) 100%)",
            }}
          >
            <h2 style={{ fontFamily: "var(--font-cinzel), serif", fontSize: "1.3rem", marginBottom: "0.75rem" }}>
              Ingin Konsultasi Lebih Lanjut?
            </h2>
            <p style={{ color: "var(--color-text-secondary)", marginBottom: "1.5rem" }}>
              Booking sesi dengan reader kami untuk pengalaman tarot yang lebih personal dan mendalam.
            </p>
            <Button href="/booking" variant="gold" size="md">
              🔮 Booking Sesi Sekarang
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
