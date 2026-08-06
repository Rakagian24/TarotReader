"use client";

import type { Metadata } from "next";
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

export default function LoginPage() {
  const [form, setForm] = useState({ email: "", password: "" });

  return (
    <div
      className="glass-card w-full max-w-md p-10"
      style={{ border: "1px solid var(--color-border)" }}
    >
      {/* Logo */}
      <div className="text-center mb-8">
        <div style={{ fontSize: "2.5rem", marginBottom: "0.5rem" }}>🔮</div>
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
          Tarot Reader
        </h1>
        <p style={{ color: "var(--color-text-muted)", fontSize: "0.85rem", marginTop: "0.25rem" }}>
          Masuk ke akunmu
        </p>
      </div>

      <form className="flex flex-col gap-4" onSubmit={(e) => e.preventDefault()}>
        <div className="flex flex-col gap-2">
          <label htmlFor="login-email" style={{ fontSize: "0.85rem", color: "var(--color-text-secondary)" }}>
            Email
          </label>
          <input
            id="login-email"
            type="email"
            placeholder="email@kamu.com"
            value={form.email}
            onChange={(e) => setForm((p) => ({ ...p, email: e.target.value }))}
            style={inputStyle}
            required
          />
        </div>
        <div className="flex flex-col gap-2">
          <div className="flex justify-between">
            <label htmlFor="login-password" style={{ fontSize: "0.85rem", color: "var(--color-text-secondary)" }}>
              Password
            </label>
            <Link href="/lupa-password" style={{ fontSize: "0.8rem", color: "var(--color-gold)" }}>
              Lupa password?
            </Link>
          </div>
          <input
            id="login-password"
            type="password"
            placeholder="••••••••"
            value={form.password}
            onChange={(e) => setForm((p) => ({ ...p, password: e.target.value }))}
            style={inputStyle}
            required
          />
        </div>

        <Button variant="gold" size="md" className="w-full mt-2" id="login-submit">
          Masuk
        </Button>
      </form>

      <div
        className="flex items-center gap-3 my-6"
        style={{ color: "var(--color-text-muted)", fontSize: "0.8rem" }}
      >
        <div style={{ flex: 1, height: "1px", background: "var(--color-border-subtle)" }} />
        atau
        <div style={{ flex: 1, height: "1px", background: "var(--color-border-subtle)" }} />
      </div>

      <button
        id="login-google"
        style={{
          width: "100%",
          padding: "0.75rem",
          borderRadius: "var(--radius-sm)",
          border: "1px solid var(--color-border)",
          background: "var(--color-surface)",
          color: "var(--color-text-primary)",
          fontSize: "0.9rem",
          cursor: "pointer",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: "0.5rem",
          transition: "all var(--transition-fast)",
        }}
      >
        <span>🔵</span> Masuk dengan Google
      </button>

      <p style={{ textAlign: "center", marginTop: "1.5rem", fontSize: "0.875rem", color: "var(--color-text-muted)" }}>
        Belum punya akun?{" "}
        <Link href="/daftar" style={{ color: "var(--color-gold)", fontWeight: 600 }}>
          Daftar sekarang
        </Link>
      </p>
    </div>
  );
}
