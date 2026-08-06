"use client";

import Link from "next/link";
import Button from "@/components/ui/Button";
import { useState } from "react";

const inputStyle: React.CSSProperties = {
  background: "var(--color-surface-hover)",
  border: "1px solid var(--color-border)",
  borderRadius: "var(--radius-sm)",
  padding: "0.75rem 1rem",
  color: "var(--color-text-primary)",
  fontSize: "0.9rem",
  outline: "none",
  width: "100%",
};

export default function DaftarPage() {
  const [form, setForm] = useState({ name: "", email: "", phone: "", password: "" });

  return (
    <div className="glass-card w-full max-w-md p-10" style={{ border: "1px solid var(--color-border)" }}>
      <div className="text-center mb-8">
        <div style={{ fontSize: "2.5rem", marginBottom: "0.5rem" }}>✨</div>
        <h1
          style={{
            fontFamily: "var(--font-cinzel), serif",
            fontSize: "1.5rem",
            background: "var(--gradient-gold)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            backgroundClip: "text",
          }}
        >
          Buat Akun
        </h1>
        <p style={{ color: "var(--color-text-muted)", fontSize: "0.85rem", marginTop: "0.25rem" }}>
          Bergabung dengan komunitas kami
        </p>
      </div>

      <form className="flex flex-col gap-4" onSubmit={(e) => e.preventDefault()}>
        {[
          { id: "register-name", label: "Nama Lengkap", key: "name", type: "text", placeholder: "Nama kamu" },
          { id: "register-email", label: "Email", key: "email", type: "email", placeholder: "email@kamu.com" },
          { id: "register-phone", label: "No. WhatsApp", key: "phone", type: "tel", placeholder: "+62 8xx-xxxx-xxxx" },
          { id: "register-password", label: "Password", key: "password", type: "password", placeholder: "Min. 8 karakter" },
        ].map((f) => (
          <div key={f.id} className="flex flex-col gap-2">
            <label htmlFor={f.id} style={{ fontSize: "0.85rem", color: "var(--color-text-secondary)" }}>
              {f.label}
            </label>
            <input
              id={f.id}
              type={f.type}
              placeholder={f.placeholder}
              value={form[f.key as keyof typeof form]}
              onChange={(e) => setForm((p) => ({ ...p, [f.key]: e.target.value }))}
              style={inputStyle}
              required
            />
          </div>
        ))}

        <Button variant="gold" size="md" className="w-full mt-2" id="register-submit">
          Buat Akun ✦
        </Button>
      </form>

      <p style={{ textAlign: "center", marginTop: "1.5rem", fontSize: "0.875rem", color: "var(--color-text-muted)" }}>
        Sudah punya akun?{" "}
        <Link href="/login" style={{ color: "var(--color-gold)", fontWeight: 600 }}>
          Masuk di sini
        </Link>
      </p>
    </div>
  );
}
