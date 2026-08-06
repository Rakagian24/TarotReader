"use client";

import type { Metadata } from "next";
import Card from "@/components/ui/Card";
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

export default function ProfilPage() {
  const [form, setForm] = useState({
    name: "Anisa Rahma",
    email: "anisa@email.com",
    phone: "+62 812-3456-7890",
  });
  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  return (
    <div className="flex flex-col gap-6">
      <h1 style={{ fontFamily: "var(--font-cinzel), serif", fontSize: "1.6rem" }}>
        Profil Akun
      </h1>

      {/* Avatar */}
      <Card className="flex items-center gap-5">
        <div
          style={{
            width: "72px",
            height: "72px",
            borderRadius: "50%",
            background: "var(--color-surface-hover)",
            border: "2px solid var(--color-gold)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: "2rem",
            flexShrink: 0,
          }}
        >
          👤
        </div>
        <div>
          <h2 style={{ fontFamily: "var(--font-cinzel), serif", fontSize: "1rem", marginBottom: "0.25rem" }}>
            {form.name}
          </h2>
          <p style={{ color: "var(--color-text-muted)", fontSize: "0.8rem" }}>Member sejak 2026</p>
          <button
            id="upload-avatar"
            style={{
              marginTop: "0.5rem",
              fontSize: "0.8rem",
              color: "var(--color-gold)",
              background: "none",
              border: "none",
              cursor: "pointer",
              padding: 0,
            }}
          >
            Ganti Foto
          </button>
        </div>
      </Card>

      {/* Form */}
      <Card className="flex flex-col gap-5">
        <h2 style={{ fontFamily: "var(--font-cinzel), serif", fontSize: "1rem", color: "var(--color-gold)" }}>
          Informasi Pribadi
        </h2>
        {[
          { id: "profile-name", label: "Nama Lengkap", key: "name", type: "text" },
          { id: "profile-email", label: "Email", key: "email", type: "email" },
          { id: "profile-phone", label: "No. WhatsApp", key: "phone", type: "tel" },
        ].map((f) => (
          <div key={f.id} className="flex flex-col gap-2">
            <label htmlFor={f.id} style={{ fontSize: "0.85rem", color: "var(--color-text-secondary)" }}>
              {f.label}
            </label>
            <input
              id={f.id}
              type={f.type}
              value={form[f.key as keyof typeof form]}
              onChange={(e) => setForm((p) => ({ ...p, [f.key]: e.target.value }))}
              style={inputStyle}
            />
          </div>
        ))}

        <div className="flex items-center gap-4">
          <Button variant="gold" size="md" onClick={handleSave} id="save-profile">
            Simpan Perubahan
          </Button>
          {saved && (
            <span style={{ color: "var(--color-success)", fontSize: "0.85rem" }}>
              ✓ Tersimpan!
            </span>
          )}
        </div>
      </Card>

      {/* Password */}
      <Card className="flex flex-col gap-4">
        <h2 style={{ fontFamily: "var(--font-cinzel), serif", fontSize: "1rem", color: "var(--color-gold)" }}>
          Ubah Password
        </h2>
        {[
          { id: "current-password", label: "Password Saat Ini" },
          { id: "new-password", label: "Password Baru" },
          { id: "confirm-password", label: "Konfirmasi Password Baru" },
        ].map((f) => (
          <div key={f.id} className="flex flex-col gap-2">
            <label htmlFor={f.id} style={{ fontSize: "0.85rem", color: "var(--color-text-secondary)" }}>
              {f.label}
            </label>
            <input id={f.id} type="password" placeholder="••••••••" style={inputStyle} />
          </div>
        ))}
        <Button variant="outline" size="md" className="w-fit" id="update-password">
          Update Password
        </Button>
      </Card>

      {/* Danger */}
      <div className="glass-card flex flex-col gap-3 p-6" style={{ border: "1px solid rgba(248,113,113,0.3)" }}>
        <h2 style={{ fontFamily: "var(--font-cinzel), serif", fontSize: "1rem", color: "var(--color-error)" }}>
          Zona Bahaya
        </h2>
        <p style={{ color: "var(--color-text-muted)", fontSize: "0.85rem" }}>
          Menghapus akun bersifat permanen dan tidak dapat dibatalkan.
        </p>
        <button
          id="delete-account"
          style={{
            padding: "0.5rem 1rem",
            borderRadius: "var(--radius-sm)",
            border: "1px solid rgba(248,113,113,0.4)",
            background: "rgba(248,113,113,0.08)",
            color: "var(--color-error)",
            fontSize: "0.85rem",
            cursor: "pointer",
            width: "fit-content",
          }}
        >
          Hapus Akun
        </button>
      </div>
    </div>
  );
}
