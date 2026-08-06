import type { Metadata } from "next";
import Badge from "@/components/ui/Badge";
import Card from "@/components/ui/Card";
import Button from "@/components/ui/Button";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Blog & Artikel",
  description: "Artikel edukasi tarot, spiritualitas, dan pengembangan diri dari Tarot Reader Bandung.",
};

const posts = [
  {
    slug: "mengenal-major-arcana",
    title: "Mengenal 22 Kartu Major Arcana dan Maknanya",
    category: "Edukasi Tarot",
    excerpt: "Major Arcana adalah 22 kartu paling kuat dalam deck tarot. Pelajari makna mendalam dari The Fool hingga The World dan bagaimana mereka mencerminkan perjalanan jiwa.",
    date: "2026-07-28",
    readTime: "8 menit",
    cover: "🎴",
  },
  {
    slug: "cara-membaca-celtic-cross",
    title: "Panduan Lengkap Celtic Cross Spread",
    category: "Panduan",
    excerpt: "Celtic Cross adalah spread tarot paling populer dan komprehensif. Pelajari cara membaca 10 posisi kartu dan menginterpretasikannya secara holistik.",
    date: "2026-07-20",
    readTime: "12 menit",
    cover: "✨",
  },
  {
    slug: "tarot-untuk-karir",
    title: "Menggunakan Tarot untuk Keputusan Karir",
    category: "Aplikasi",
    excerpt: "Tarot bukan sekadar ramalan — ini adalah alat refleksi yang powerful untuk membantu kamu mengambil keputusan karir yang lebih bijak dan terarah.",
    date: "2026-07-15",
    readTime: "6 menit",
    cover: "💼",
  },
  {
    slug: "tarot-dan-astrologi",
    title: "Hubungan Tarot dan Astrologi: Panduan Pemula",
    category: "Edukasi",
    excerpt: "Tahukah kamu bahwa setiap kartu tarot memiliki korespondensi astrologi? Pelajari bagaimana dua sistem ini saling melengkapi untuk pembacaan yang lebih kaya.",
    date: "2026-07-10",
    readTime: "9 menit",
    cover: "🌙",
  },
  {
    slug: "cara-merawat-kartu-tarot",
    title: "Cara Merawat dan Mensucikan Kartu Tarot",
    category: "Tips",
    excerpt: "Kartu tarotmu adalah alat sakral. Pelajari cara membersihkan energi, menyimpan, dan merawat deck tarotmu agar tetap dalam kondisi optimal.",
    date: "2026-07-05",
    readTime: "5 menit",
    cover: "🔮",
  },
  {
    slug: "pertanyaan-efektif-untuk-tarot",
    title: "Cara Merumuskan Pertanyaan yang Tepat untuk Tarot",
    category: "Tips",
    excerpt: "Kualitas pembacaan tarot sangat dipengaruhi oleh kualitas pertanyaan. Pelajari cara merumuskan pertanyaan yang open-ended dan actionable.",
    date: "2026-06-30",
    readTime: "7 menit",
    cover: "❓",
  },
];

const categories = ["Semua", "Edukasi Tarot", "Panduan", "Aplikasi", "Edukasi", "Tips"];

export default function BlogPage() {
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
          <Badge variant="purple" className="mb-4">Blog & Artikel</Badge>
          <h1
            style={{
              fontFamily: "var(--font-cinzel), serif",
              fontSize: "clamp(2rem, 5vw, 3.5rem)",
              marginBottom: "1rem",
            }}
          >
            Wawasan &{" "}
            <span
              style={{
                background: "var(--gradient-gold)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              Edukasi Tarot
            </span>
          </h1>
          <p style={{ color: "var(--color-text-secondary)", maxWidth: "500px", margin: "0 auto" }}>
            Pelajari tarot, spiritualitas, dan pengembangan diri melalui artikel-artikel yang ditulis oleh reader berpengalaman kami.
          </p>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-xl">
          {/* Category filter — static for now */}
          <div className="flex flex-wrap gap-2 mb-10">
            {categories.map((cat, i) => (
              <button
                key={cat}
                id={`blog-filter-${cat.toLowerCase().replace(/\s+/g, "-")}`}
                style={{
                  padding: "0.4rem 1rem",
                  borderRadius: "9999px",
                  fontSize: "0.85rem",
                  border: `1px solid ${i === 0 ? "var(--color-gold)" : "var(--color-border)"}`,
                  background: i === 0 ? "var(--color-gold-glow)" : "transparent",
                  color: i === 0 ? "var(--color-gold)" : "var(--color-text-secondary)",
                  cursor: "pointer",
                  transition: "all var(--transition-fast)",
                }}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {posts.map((post) => (
              <Link
                key={post.slug}
                href={`/blog/${post.slug}`}
                style={{ display: "block", height: "100%" }}
              >
                <Card hover className="flex flex-col h-full group">
                  {/* Cover */}
                  <div
                    style={{
                      height: "140px",
                      borderRadius: "var(--radius-md)",
                      background:
                        "linear-gradient(135deg, var(--color-surface-hover), var(--color-surface))",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontSize: "4rem",
                      marginBottom: "1.25rem",
                      border: "1px solid var(--color-border-subtle)",
                    }}
                  >
                    {post.cover}
                  </div>

                  <Badge variant="purple" className="mb-3 w-fit">{post.category}</Badge>

                  <h2
                    style={{
                      fontFamily: "var(--font-cinzel), serif",
                      fontSize: "1rem",
                      lineHeight: 1.4,
                      marginBottom: "0.75rem",
                      color: "var(--color-text-primary)",
                      flexGrow: 1,
                    }}
                  >
                    {post.title}
                  </h2>

                  <p
                    style={{
                      color: "var(--color-text-secondary)",
                      fontSize: "0.85rem",
                      lineHeight: 1.6,
                      marginBottom: "1rem",
                      display: "-webkit-box",
                      WebkitLineClamp: 3,
                      WebkitBoxOrient: "vertical",
                      overflow: "hidden",
                    }}
                  >
                    {post.excerpt}
                  </p>

                  <div
                    className="flex items-center justify-between"
                    style={{ borderTop: "1px solid var(--color-border-subtle)", paddingTop: "0.75rem" }}
                  >
                    <span style={{ fontSize: "0.75rem", color: "var(--color-text-muted)" }}>
                      {new Date(post.date).toLocaleDateString("id-ID", {
                        day: "numeric",
                        month: "long",
                        year: "numeric",
                      })}
                    </span>
                    <span style={{ fontSize: "0.75rem", color: "var(--color-gold)" }}>
                      ⏱ {post.readTime}
                    </span>
                  </div>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
