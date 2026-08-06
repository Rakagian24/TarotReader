import type { Metadata } from "next";
import Badge from "@/components/ui/Badge";
import Card from "@/components/ui/Card";
import Button from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "FAQ — Pertanyaan Umum",
  description: "Jawaban atas pertanyaan umum seputar booking, pembayaran, privasi, dan refund.",
};

const faqs = [
  {
    q: "Apakah sesi tarot ini aman dan terpercaya?",
    a: "Ya, semua reader kami telah melalui kurasi ketat dan memiliki pengalaman minimal 2 tahun. Setiap sesi bersifat privat dan rahasia. Kami tidak menyimpan rekaman tanpa izin Anda.",
  },
  {
    q: "Bagaimana cara melakukan booking?",
    a: "Pilih layanan → pilih reader → pilih jadwal → isi data diri → lakukan pembayaran. Konfirmasi akan dikirim via email dan WhatsApp setelah pembayaran berhasil.",
  },
  {
    q: "Metode pembayaran apa yang tersedia?",
    a: "Kami mendukung transfer bank, e-wallet (GoPay, OVO, Dana, ShopeePay), QRIS, dan kartu kredit/debit melalui payment gateway yang aman.",
  },
  {
    q: "Apakah ada kebijakan refund?",
    a: "Refund penuh dapat dilakukan hingga 24 jam sebelum jadwal sesi. Reschedule gratis tersedia hingga 12 jam sebelum sesi. Untuk kasus khusus, hubungi kami langsung.",
  },
  {
    q: "Berapa lama saya harus menunggu setelah booking?",
    a: "Konfirmasi otomatis dikirim dalam 5 menit setelah pembayaran. Reader akan mempersiapkan sesi sesuai jadwal yang dipilih. Reminder akan dikirim H-1 dan 30 menit sebelum sesi.",
  },
  {
    q: "Apakah bisa booking untuk orang lain?",
    a: "Bisa! Anda dapat booking untuk teman atau keluarga. Cukup isi nama dan informasi orang yang akan menjalani sesi pada form data diri.",
  },
  {
    q: "Apakah ada jaminan privasi?",
    a: "Privasi Anda adalah prioritas kami. Seluruh data dan percakapan sesi bersifat rahasia dan tidak akan dibagikan kepada pihak ketiga manapun.",
  },
  {
    q: "Bisa booking di luar jam operasional?",
    a: "Booking dapat dilakukan kapan saja melalui platform kami 24/7. Sesi tersedia sesuai jadwal masing-masing reader yang dapat dilihat saat proses booking.",
  },
];

export default function FAQPage() {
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
          <Badge variant="gold" className="mb-4">FAQ</Badge>
          <h1
            style={{
              fontFamily: "var(--font-cinzel), serif",
              fontSize: "clamp(2rem, 5vw, 3.5rem)",
              marginBottom: "1rem",
            }}
          >
            Pertanyaan yang{" "}
            <span
              style={{
                background: "var(--gradient-gold)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              Sering Ditanya
            </span>
          </h1>
          <p style={{ color: "var(--color-text-secondary)", maxWidth: "500px", margin: "0 auto" }}>
            Tidak menemukan jawaban yang dicari? Hubungi kami langsung.
          </p>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-xl max-w-3xl mx-auto">
          <div className="flex flex-col gap-4">
            {faqs.map((faq, i) => (
              <Card key={i} className="flex flex-col gap-3">
                <h2
                  style={{
                    fontFamily: "var(--font-cinzel), serif",
                    fontSize: "1rem",
                    color: "var(--color-gold)",
                    display: "flex",
                    gap: "0.75rem",
                  }}
                >
                  <span style={{ color: "var(--color-gold-dark)", flexShrink: 0 }}>
                    {String(i + 1).padStart(2, "0")}.
                  </span>
                  {faq.q}
                </h2>
                <p style={{ color: "var(--color-text-secondary)", lineHeight: 1.8, fontSize: "0.9rem" }}>
                  {faq.a}
                </p>
              </Card>
            ))}
          </div>

          <div className="text-center mt-12">
            <p style={{ color: "var(--color-text-secondary)", marginBottom: "1rem" }}>
              Masih punya pertanyaan?
            </p>
            <Button href="/kontak" variant="gold">
              Hubungi Kami
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
