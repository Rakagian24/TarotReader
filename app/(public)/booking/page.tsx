"use client";

import Badge from "@/components/ui/Badge";
import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";
import { useState, Suspense, useEffect } from "react";
import { useSearchParams } from "next/navigation";

const steps = [
  { id: 1, label: "Layanan" },
  { id: 2, label: "Data Diri" },
  { id: 3, label: "Pembayaran" },
];

const services = [
  { id: "chat-starter", name: "Chat Starter", method: "chat", icon: "💬", duration: "30 menit", price: 75000 },
  { id: "chat-deep", name: "Deep Chat", method: "chat", icon: "💬", duration: "60 menit", price: 135000, promo: true },
  { id: "voice-basic", name: "Voice Basic", method: "voice", icon: "🎙️", duration: "45 menit", price: 125000 },
  { id: "voice-premium", name: "Voice Premium", method: "voice", icon: "🎙️", duration: "90 menit", price: 220000, promo: true },
  { id: "video-standard", name: "Video Standard", method: "video", icon: "🎥", duration: "60 menit", price: 175000 },
  { id: "video-vip", name: "Video VIP", method: "video", icon: "🎥", duration: "90 menit", price: 299000 },
];

function formatPrice(p: number) {
  return new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR", minimumFractionDigits: 0 }).format(p);
}

function BookingContent() {
  const searchParams = useSearchParams();
  const initDate = searchParams.get("date") || "";
  const initTime = searchParams.get("time") || "";

  const [step, setStep] = useState(1);
  const [selected, setSelected] = useState({
    service: "",
    date: initDate,
    time: initTime,
    name: "",
    email: "",
    phone: "",
    notes: "",
  });

  useEffect(() => {
    if (initDate || initTime) {
      setSelected(p => ({ ...p, date: initDate || p.date, time: initTime || p.time }));
    }
  }, [initDate, initTime]);

  const selectedService = services.find((s) => s.id === selected.service);

  const canNext = () => {
    if (step === 1) return !!selected.service;
    if (step === 2) return !!selected.name && !!selected.email && !!selected.phone;
    return false;
  };

  return (
    <div style={{ background: "var(--color-bg)", minHeight: "100vh" }}>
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
          <Badge variant="gold" className="mb-4">Booking Sesi</Badge>
          <h1
            style={{
              fontFamily: "var(--font-cinzel), serif",
              fontSize: "clamp(1.8rem, 4vw, 3rem)",
            }}
          >
            Booking{" "}
            <span
              style={{
                background: "var(--gradient-gold)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              Sesi Tarot
            </span>
          </h1>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-xl max-w-3xl mx-auto">
          {(!selected.date || !selected.time) && (
            <Card className="mb-8 border-yellow-500 bg-yellow-500/10 p-6 flex flex-col items-center text-center">
              <h3 style={{ color: "var(--color-gold)", marginBottom: "0.5rem" }}>⚠️ Jadwal Belum Dipilih</h3>
              <p style={{ color: "var(--color-text-secondary)", marginBottom: "1rem" }}>
                Anda belum memilih jadwal sesi. Silakan pilih tanggal dan waktu terlebih dahulu.
              </p>
              <Button href="/jadwal" variant="gold">
                Pilih Jadwal Sekarang
              </Button>
            </Card>
          )}

          {/* Stepper */}
          <div className="flex items-center justify-center mb-10 overflow-x-auto pb-2">
            {steps.map((s, i) => (
              <div key={s.id} className="flex items-center">
                <div className="flex flex-col items-center gap-1">
                  <div
                    style={{
                      width: "36px",
                      height: "36px",
                      borderRadius: "50%",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontSize: "0.85rem",
                      fontWeight: 600,
                      background:
                        step > s.id
                          ? "var(--color-gold)"
                          : step === s.id
                          ? "var(--gradient-purple)"
                          : "var(--color-surface)",
                      color:
                        step > s.id
                          ? "var(--color-bg)"
                          : step === s.id
                          ? "white"
                          : "var(--color-text-muted)",
                      border: `2px solid ${step >= s.id ? (step > s.id ? "var(--color-gold)" : "var(--color-purple)") : "var(--color-border)"}`,
                      transition: "all var(--transition-base)",
                      flexShrink: 0,
                    }}
                  >
                    {step > s.id ? "✓" : s.id}
                  </div>
                  <span
                    style={{
                      fontSize: "0.7rem",
                      color: step >= s.id ? "var(--color-text-primary)" : "var(--color-text-muted)",
                      whiteSpace: "nowrap",
                    }}
                  >
                    {s.label}
                  </span>
                </div>
                {i < steps.length - 1 && (
                  <div
                    style={{
                      width: "40px",
                      height: "1px",
                      background: step > s.id ? "var(--color-gold)" : "var(--color-border)",
                      margin: "0 4px",
                      marginBottom: "20px",
                      flexShrink: 0,
                      transition: "background var(--transition-base)",
                    }}
                  />
                )}
              </div>
            ))}
          </div>

          <div style={{
            opacity: (!selected.date || !selected.time) ? 0.5 : 1,
            pointerEvents: (!selected.date || !selected.time) ? "none" : "auto",
            transition: "opacity 0.3s"
          }}>
            {/* Step 1: Layanan */}
            {step === 1 && (
              <div>
                <h2 style={{ fontFamily: "var(--font-cinzel), serif", fontSize: "1.3rem", marginBottom: "1.5rem" }}>
                  Pilih Layanan
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {services.map((s) => (
                    <div
                      key={s.id}
                      id={`service-${s.id}`}
                      onClick={() => setSelected((p) => ({ ...p, service: s.id }))}
                      style={{
                        padding: "1.25rem",
                        borderRadius: "var(--radius-md)",
                        border: `2px solid ${selected.service === s.id ? "var(--color-gold)" : "var(--color-border)"}`,
                        background:
                          selected.service === s.id ? "var(--color-gold-glow)" : "var(--color-surface)",
                        cursor: "pointer",
                        transition: "all var(--transition-fast)",
                        position: "relative",
                      }}
                    >
                      {s.promo && (
                        <div style={{ position: "absolute", top: "10px", right: "10px" }}>
                          <Badge variant="gold">🔥 Terlaris</Badge>
                        </div>
                      )}
                      <div style={{ fontSize: "1.75rem", marginBottom: "0.5rem" }}>{s.icon}</div>
                      <div style={{ fontFamily: "var(--font-cinzel), serif", fontSize: "0.95rem", marginBottom: "0.25rem" }}>
                        {s.name}
                      </div>
                      <div style={{ color: "var(--color-text-muted)", fontSize: "0.8rem", marginBottom: "0.5rem" }}>
                        ⏱ {s.duration}
                      </div>
                      <div style={{ fontWeight: 700, color: "var(--color-gold)", fontSize: "1.1rem" }}>
                        {formatPrice(s.price)}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Step 2: Data Diri */}
            {step === 2 && (
              <div>
                <h2 style={{ fontFamily: "var(--font-cinzel), serif", fontSize: "1.3rem", marginBottom: "1.5rem" }}>
                  Data Diri
                </h2>
                <div className="flex flex-col gap-4">
                  {[
                    { id: "booking-name", label: "Nama Lengkap", key: "name", type: "text", placeholder: "Nama kamu" },
                    { id: "booking-email", label: "Email", key: "email", type: "email", placeholder: "email@kamu.com" },
                    { id: "booking-phone", label: "No. WhatsApp", key: "phone", type: "tel", placeholder: "+62 8xx-xxxx-xxxx" },
                  ].map((field) => (
                    <div key={field.id} className="flex flex-col gap-2">
                      <label htmlFor={field.id} style={{ fontSize: "0.85rem", color: "var(--color-text-secondary)" }}>
                        {field.label}
                      </label>
                      <input
                        id={field.id}
                        type={field.type}
                        placeholder={field.placeholder}
                        value={selected[field.key as keyof typeof selected]}
                        onChange={(e) => setSelected((p) => ({ ...p, [field.key]: e.target.value }))}
                        style={{
                          background: "var(--color-surface-hover)",
                          border: "1px solid var(--color-border)",
                          borderRadius: "var(--radius-sm)",
                          padding: "0.75rem 1rem",
                          color: "var(--color-text-primary)",
                          fontSize: "0.9rem",
                          outline: "none",
                        }}
                      />
                    </div>
                  ))}
                  <div className="flex flex-col gap-2">
                    <label htmlFor="booking-notes" style={{ fontSize: "0.85rem", color: "var(--color-text-secondary)" }}>
                      Fokus Konsultasi (opsional)
                    </label>
                    <textarea
                      id="booking-notes"
                      rows={3}
                      placeholder="Topik atau pertanyaan yang ingin kamu bahas..."
                      value={selected.notes}
                      onChange={(e) => setSelected((p) => ({ ...p, notes: e.target.value }))}
                      style={{
                        background: "var(--color-surface-hover)",
                        border: "1px solid var(--color-border)",
                        borderRadius: "var(--radius-sm)",
                        padding: "0.75rem 1rem",
                        color: "var(--color-text-primary)",
                        fontSize: "0.9rem",
                        outline: "none",
                        resize: "vertical",
                        fontFamily: "inherit",
                      }}
                    />
                  </div>
                </div>
              </div>
            )}

            {/* Step 3: Pembayaran */}
            {step === 3 && selectedService && (
              <div>
                <h2 style={{ fontFamily: "var(--font-cinzel), serif", fontSize: "1.3rem", marginBottom: "1.5rem" }}>
                  Ringkasan & Pembayaran
                </h2>
                <Card className="mb-6">
                  <h3 style={{ fontFamily: "var(--font-cinzel), serif", fontSize: "1rem", marginBottom: "1rem", color: "var(--color-gold)" }}>
                    Ringkasan Booking
                  </h3>
                  {[
                    { label: "Layanan", value: selectedService.name },
                    { label: "Tanggal", value: selected.date ? new Date(selected.date).toLocaleDateString("id-ID", { weekday: "long", day: "numeric", month: "long", year: "numeric" }) : "-" },
                    { label: "Waktu", value: `${selected.time} WIB` },
                    { label: "Nama", value: selected.name },
                    { label: "Email", value: selected.email },
                    { label: "WhatsApp", value: selected.phone },
                  ].map((item) => (
                    <div
                      key={item.label}
                      className="flex justify-between py-2"
                      style={{ borderBottom: "1px solid var(--color-border-subtle)" }}
                    >
                      <span style={{ color: "var(--color-text-muted)", fontSize: "0.875rem" }}>{item.label}</span>
                      <span style={{ color: "var(--color-text-primary)", fontSize: "0.875rem", fontWeight: 500 }}>{item.value}</span>
                    </div>
                  ))}
                  <div className="flex justify-between pt-3 mt-1">
                    <span style={{ fontFamily: "var(--font-cinzel), serif", fontSize: "1rem" }}>Total</span>
                    <span style={{ fontFamily: "var(--font-cinzel), serif", fontSize: "1.2rem", color: "var(--color-gold)", fontWeight: 700 }}>
                      {formatPrice(selectedService.price)}
                    </span>
                  </div>
                </Card>
                <Button variant="gold" size="lg" className="w-full" id="booking-pay-now">
                  💳 Bayar Sekarang — {formatPrice(selectedService.price)}
                </Button>
                <p style={{ textAlign: "center", color: "var(--color-text-muted)", fontSize: "0.8rem", marginTop: "0.75rem" }}>
                  🔒 Pembayaran aman via Midtrans · GoPay · OVO · Transfer Bank
                </p>
              </div>
            )}

            {/* Navigation */}
            <div className="flex justify-between mt-8 pt-6" style={{ borderTop: "1px solid var(--color-border-subtle)" }}>
              {step > 1 ? (
                <Button variant="ghost" onClick={() => setStep((p) => p - 1)} id="booking-prev">
                  ← Kembali
                </Button>
              ) : (
                <div />
              )}
              {step < 3 && (
                <Button
                  variant="gold"
                  onClick={() => setStep((p) => p + 1)}
                  disabled={!canNext()}
                  id="booking-next"
                  className={!canNext() ? "opacity-40 cursor-not-allowed" : ""}
                >
                  Lanjutkan →
                </Button>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default function BookingPage() {
  return (
    <Suspense fallback={<div className="flex items-center justify-center min-h-screen text-white">Memuat...</div>}>
      <BookingContent />
    </Suspense>
  );
}
