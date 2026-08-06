import type { Metadata } from "next";
import Badge from "@/components/ui/Badge";
import Card from "@/components/ui/Card";
import Button from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "Kontak",
  description: "Hubungi Tarot Reader Bandung via WhatsApp, email, atau form kontak.",
};

export default function KontakPage() {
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
          <Badge variant="gold" className="mb-4">Kontak</Badge>
          <h1
            style={{
              fontFamily: "var(--font-cinzel), serif",
              fontSize: "clamp(2rem, 5vw, 3.5rem)",
              marginBottom: "1rem",
            }}
          >
            Hubungi{" "}
            <span
              style={{
                background: "var(--gradient-gold)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              Kami
            </span>
          </h1>
          <p style={{ color: "var(--color-text-secondary)", maxWidth: "500px", margin: "0 auto" }}>
            Ada pertanyaan atau butuh bantuan? Tim kami siap membantu.
          </p>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-xl">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
            {/* Info Kontak */}
            <div className="flex flex-col gap-6">
              <h2
                style={{
                  fontFamily: "var(--font-cinzel), serif",
                  fontSize: "1.5rem",
                  marginBottom: "0.5rem",
                }}
              >
                Info Kontak
              </h2>

              {[
                {
                  icon: "💬",
                  title: "WhatsApp",
                  value: "+62 812-3456-7890",
                  desc: "Respon cepat 09.00 – 21.00 WIB",
                  href: "https://wa.me/6281234567890",
                  id: "contact-whatsapp",
                },
                {
                  icon: "📧",
                  title: "Email",
                  value: "halo@tarotreaderbandung.id",
                  desc: "Balas dalam 1×24 jam",
                  href: "mailto:halo@tarotreaderbandung.id",
                  id: "contact-email",
                },
                {
                  icon: "📸",
                  title: "Instagram",
                  value: "@tarotreaderbandung",
                  desc: "DM untuk pertanyaan cepat",
                  href: "https://instagram.com/tarotreaderbandung",
                  id: "contact-instagram",
                },
                {
                  icon: "🕐",
                  title: "Jam Operasional",
                  value: "Setiap Hari",
                  desc: "09.00 – 21.00 WIB",
                  href: null,
                  id: "contact-hours",
                },
              ].map((item) => (
                <Card key={item.title} className="flex items-start gap-4">
                  <div
                    style={{
                      width: "48px",
                      height: "48px",
                      borderRadius: "var(--radius-sm)",
                      background: "var(--color-gold-glow)",
                      border: "1px solid var(--color-border)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontSize: "1.4rem",
                      flexShrink: 0,
                    }}
                  >
                    {item.icon}
                  </div>
                  <div>
                    <div
                      style={{
                        fontSize: "0.75rem",
                        color: "var(--color-text-muted)",
                        textTransform: "uppercase",
                        letterSpacing: "0.08em",
                        marginBottom: "0.25rem",
                      }}
                    >
                      {item.title}
                    </div>
                    {item.href ? (
                      <a
                        id={item.id}
                        href={item.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        style={{
                          color: "var(--color-gold)",
                          fontWeight: 600,
                          fontSize: "0.95rem",
                          display: "block",
                          marginBottom: "0.25rem",
                        }}
                      >
                        {item.value}
                      </a>
                    ) : (
                      <div
                        style={{
                          color: "var(--color-text-primary)",
                          fontWeight: 600,
                          fontSize: "0.95rem",
                          marginBottom: "0.25rem",
                        }}
                      >
                        {item.value}
                      </div>
                    )}
                    <div style={{ color: "var(--color-text-muted)", fontSize: "0.8rem" }}>
                      {item.desc}
                    </div>
                  </div>
                </Card>
              ))}
            </div>

            {/* Form Kontak */}
            <div>
              <h2
                style={{
                  fontFamily: "var(--font-cinzel), serif",
                  fontSize: "1.5rem",
                  marginBottom: "1.5rem",
                }}
              >
                Kirim Pesan
              </h2>
              <Card className="flex flex-col gap-5">
                <div className="flex flex-col gap-2">
                  <label
                    htmlFor="contact-name"
                    style={{ fontSize: "0.85rem", color: "var(--color-text-secondary)" }}
                  >
                    Nama Lengkap
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    placeholder="Nama kamu"
                    style={{
                      background: "var(--color-surface-hover)",
                      border: "1px solid var(--color-border)",
                      borderRadius: "var(--radius-sm)",
                      padding: "0.75rem 1rem",
                      color: "var(--color-text-primary)",
                      fontSize: "0.9rem",
                      outline: "none",
                      width: "100%",
                    }}
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <label
                    htmlFor="contact-email"
                    style={{ fontSize: "0.85rem", color: "var(--color-text-secondary)" }}
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    placeholder="email@kamu.com"
                    style={{
                      background: "var(--color-surface-hover)",
                      border: "1px solid var(--color-border)",
                      borderRadius: "var(--radius-sm)",
                      padding: "0.75rem 1rem",
                      color: "var(--color-text-primary)",
                      fontSize: "0.9rem",
                      outline: "none",
                      width: "100%",
                    }}
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <label
                    htmlFor="contact-subject"
                    style={{ fontSize: "0.85rem", color: "var(--color-text-secondary)" }}
                  >
                    Subjek
                  </label>
                  <input
                    id="contact-subject"
                    type="text"
                    placeholder="Topik pesan kamu"
                    style={{
                      background: "var(--color-surface-hover)",
                      border: "1px solid var(--color-border)",
                      borderRadius: "var(--radius-sm)",
                      padding: "0.75rem 1rem",
                      color: "var(--color-text-primary)",
                      fontSize: "0.9rem",
                      outline: "none",
                      width: "100%",
                    }}
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <label
                    htmlFor="contact-message"
                    style={{ fontSize: "0.85rem", color: "var(--color-text-secondary)" }}
                  >
                    Pesan
                  </label>
                  <textarea
                    id="contact-message"
                    rows={5}
                    placeholder="Tulis pesanmu di sini..."
                    style={{
                      background: "var(--color-surface-hover)",
                      border: "1px solid var(--color-border)",
                      borderRadius: "var(--radius-sm)",
                      padding: "0.75rem 1rem",
                      color: "var(--color-text-primary)",
                      fontSize: "0.9rem",
                      outline: "none",
                      width: "100%",
                      resize: "vertical",
                      fontFamily: "inherit",
                    }}
                  />
                </div>
                <Button variant="gold" size="md" id="contact-submit">
                  Kirim Pesan ✦
                </Button>
              </Card>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
