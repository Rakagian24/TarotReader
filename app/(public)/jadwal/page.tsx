"use client";

import { useState } from "react";
import Badge from "@/components/ui/Badge";
import Button from "@/components/ui/Button";
import { useRouter } from "next/navigation";

interface SlotStatus {
  time: string;
  available: boolean;
  status: string;
}

const daysOfWeek = ["Sen", "Sel", "Rab", "Kam", "Jum", "Sab", "Min"];
const monthNames = ["Januari", "Februari", "Maret", "April", "Mei", "Juni", "Juli", "Agustus", "September", "Oktober", "November", "Desember"];

export default function JadwalPage() {
  const router = useRouter();
  
  // Start with current month
  const today = new Date();
  const [currentDate, setCurrentDate] = useState(new Date(today.getFullYear(), today.getMonth(), 1));
  
  // Modal state
  const [selectedDateStr, setSelectedDateStr] = useState<string | null>(null);
  const [loadingSlots, setLoadingSlots] = useState(false);
  const [slotsData, setSlotsData] = useState<SlotStatus[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handlePrevMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1, 1));
  };

  const handleNextMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 1));
  };

  // Generate calendar days
  const getDaysInMonth = (year: number, month: number) => new Date(year, month + 1, 0).getDate();
  const getFirstDayOfMonth = (year: number, month: number) => {
    let day = new Date(year, month, 1).getDay();
    return day === 0 ? 6 : day - 1; // Convert Sunday(0) to 6, and shift others down (Monday=0)
  };

  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();
  const daysInMonth = getDaysInMonth(year, month);
  const firstDay = getFirstDayOfMonth(year, month);

  const blanks = Array.from({ length: firstDay }, (_, i) => i);
  const days = Array.from({ length: daysInMonth }, (_, i) => i + 1);

  const isPast = (day: number) => {
    const checkDate = new Date(year, month, day);
    const todayReset = new Date(today.getFullYear(), today.getMonth(), today.getDate());
    return checkDate < todayReset;
  };

  const isToday = (day: number) => {
    return day === today.getDate() && month === today.getMonth() && year === today.getFullYear();
  };

  const handleDateClick = async (day: number) => {
    if (isPast(day)) return;
    const dateObj = new Date(Date.UTC(year, month, day));
    const dateStr = dateObj.toISOString().split("T")[0];
    
    setSelectedDateStr(dateStr);
    setIsModalOpen(true);
    setLoadingSlots(true);
    
    try {
      const res = await fetch(`/api/availability?date=${dateStr}`);
      const data = await res.json();
      setSlotsData(data.slots || []);
    } catch (e) {
      console.error(e);
      setSlotsData([]);
    } finally {
      setLoadingSlots(false);
    }
  };

  const handleTimeClick = (t: string) => {
    if (!selectedDateStr) return;
    router.push(`/booking?date=${selectedDateStr}&time=${t}`);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setSelectedDateStr(null);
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
          <Badge variant="gold" className="mb-4">Pilih Tanggal Sesi</Badge>
          <h1
            style={{
              fontFamily: "var(--font-cinzel), serif",
              fontSize: "clamp(1.8rem, 4vw, 3rem)",
              marginBottom: "1rem"
            }}
          >
            Ketersediaan{" "}
            <span
              style={{
                background: "var(--gradient-gold)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              Jadwal
            </span>
          </h1>
          <p style={{ color: "var(--color-text-secondary)", maxWidth: "700px", margin: "0 auto" }}>
            Kami siap melayani Anda setiap hari. Silakan klik tanggal yang Anda inginkan pada kalender di bawah ini untuk melihat jam yang tersedia dan melanjutkan booking.
          </p>
        </div>
      </section>

      {/* Large Calendar Section */}
      <section className="section-padding relative">
        <div className="container-xl max-w-5xl mx-auto">
          <div 
            className="p-6 md:p-8"
            style={{ 
              background: "var(--color-surface)", 
              border: "1px solid var(--color-border)",
              borderRadius: "var(--radius-lg)",
              boxShadow: "0 10px 40px -10px rgba(0,0,0,0.5)"
            }}
          >
            {/* Calendar Header Controls */}
            <div className="flex justify-between items-center mb-8">
              <Button 
                variant="outline" 
                onClick={handlePrevMonth}
                disabled={month === today.getMonth() && year === today.getFullYear()}
              >
                ← Bulan Sebelumnya
              </Button>
              <h2 style={{ fontFamily: "var(--font-cinzel), serif", fontSize: "1.8rem", color: "var(--color-gold)", margin: 0 }}>
                {monthNames[month]} {year}
              </h2>
              <Button variant="outline" onClick={handleNextMonth}>
                Bulan Berikutnya →
              </Button>
            </div>

            {/* Days of week header */}
            <div className="grid grid-cols-7 gap-2 mb-4">
              {daysOfWeek.map((day) => (
                <div key={day} className="text-center font-bold" style={{ color: "var(--color-text-secondary)", fontSize: "0.9rem", textTransform: "uppercase", letterSpacing: "1px" }}>
                  {day}
                </div>
              ))}
            </div>

            {/* Calendar Grid */}
            <div className="grid grid-cols-7 gap-2 md:gap-4">
              {blanks.map((blank) => (
                <div 
                  key={`blank-${blank}`} 
                  style={{ 
                    minHeight: "100px",
                    background: "rgba(255,255,255,0.02)",
                    borderRadius: "var(--radius-sm)",
                    border: "1px solid transparent"
                  }} 
                />
              ))}

              {days.map((day) => {
                const past = isPast(day);
                const todayFlag = isToday(day);
                
                const dateObj = new Date(Date.UTC(year, month, day));
                const dateStr = dateObj.toISOString().split("T")[0];
                const isSelected = selectedDateStr === dateStr && isModalOpen;
                
                return (
                  <div
                    key={`day-${day}`}
                    onClick={() => handleDateClick(day)}
                    className="flex flex-col group relative overflow-hidden"
                    style={{
                      minHeight: "100px",
                      background: past ? "rgba(255,255,255,0.02)" : isSelected ? "var(--color-gold-glow)" : "var(--color-surface-hover)",
                      border: `1px solid ${isSelected || todayFlag ? 'var(--color-gold)' : 'var(--color-border-subtle)'}`,
                      borderRadius: "var(--radius-sm)",
                      padding: "0.75rem",
                      cursor: past ? "not-allowed" : "pointer",
                      transition: "all var(--transition-fast)",
                      opacity: past ? 0.4 : 1
                    }}
                  >
                    {/* Hover Effect */}
                    {!past && !isSelected && (
                      <div 
                        className="absolute inset-0 opacity-0 group-hover:opacity-100" 
                        style={{ background: "var(--color-gold-glow)", transition: "opacity 0.2s" }}
                      />
                    )}
                    
                    <div className="flex justify-between items-start relative z-10">
                      <span 
                        style={{ 
                          fontFamily: "var(--font-cinzel), serif", 
                          fontSize: "1.5rem", 
                          fontWeight: 700,
                          color: isSelected || todayFlag ? "var(--color-gold)" : "var(--color-text-primary)"
                        }}
                      >
                        {day}
                      </span>
                      {todayFlag && (
                        <span style={{ fontSize: "0.65rem", background: "var(--color-gold)", color: "var(--color-bg)", padding: "2px 6px", borderRadius: "10px", fontWeight: "bold" }}>
                          HARI INI
                        </span>
                      )}
                    </div>
                    
                    <div className="mt-auto relative z-10">
                      {past ? (
                        <div style={{ color: "var(--color-text-muted)", fontSize: "0.75rem" }}>
                          Terlewat
                        </div>
                      ) : (
                        <div>
                          <div style={{ color: "var(--color-success)", fontSize: "0.75rem", fontWeight: 600, display: "flex", alignItems: "center", gap: "4px", marginBottom: "4px" }}>
                            <div style={{ width: "6px", height: "6px", background: "var(--color-success)", borderRadius: "50%" }}></div>
                            Tersedia
                          </div>
                          <div style={{ color: "var(--color-text-secondary)", fontSize: "0.7rem" }}>
                            Buka / Klik untuk Cek
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Modal Waktu Sesi */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Backdrop */}
          <div 
            className="absolute inset-0 bg-black/70 backdrop-blur-sm animate-fade-in"
            onClick={closeModal}
          ></div>
          
          {/* Modal Content */}
          <div 
            className="relative w-full max-w-2xl bg-[var(--color-surface)] border border-[var(--color-gold)] rounded-[var(--radius-lg)] shadow-2xl p-6 md:p-8 animate-scale-up z-10"
          >
            <button 
              onClick={closeModal}
              className="absolute top-4 right-4 text-[var(--color-text-muted)] hover:text-white text-2xl leading-none"
            >
              &times;
            </button>
            
            <h3 style={{ fontFamily: "var(--font-cinzel), serif", fontSize: "1.8rem", marginBottom: "0.5rem", textAlign: "center" }}>
              Pilih Jam Sesi
            </h3>
            <p style={{ color: "var(--color-text-secondary)", textAlign: "center", marginBottom: "2rem" }}>
              Tanggal Terpilih: <strong style={{ color: "var(--color-gold)" }}>{selectedDateStr}</strong>
            </p>
            
            {loadingSlots ? (
              <div className="flex flex-col items-center justify-center py-12">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[var(--color-gold)] mb-4"></div>
                <p style={{ color: "var(--color-text-muted)" }}>Memeriksa Ketersediaan...</p>
              </div>
            ) : (
              <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-3 max-h-[60vh] overflow-y-auto pr-2">
                {slotsData.map((slot) => (
                  <button
                    key={slot.time}
                    disabled={!slot.available}
                    onClick={() => handleTimeClick(slot.time)}
                    className={`flex flex-col items-center justify-center p-4 transition-all duration-200 border rounded-[var(--radius-md)] ${
                      slot.available 
                        ? "bg-[var(--color-bg)] border-[var(--color-border)] hover:border-[var(--color-gold)] hover:-translate-y-1 cursor-pointer" 
                        : "bg-black/40 border-[var(--color-border-subtle)] opacity-50 cursor-not-allowed grayscale"
                    }`}
                  >
                    <span style={{ fontSize: "1.2rem", fontWeight: "bold", color: slot.available ? "var(--color-text-primary)" : "var(--color-text-muted)", marginBottom: "4px" }}>
                      {slot.time} WIB
                    </span>
                    <div className="flex items-center gap-1.5 mt-1">
                      <div style={{ 
                        width: "6px", height: "6px", borderRadius: "50%", 
                        background: slot.available ? "var(--color-success)" : "var(--color-error)" 
                      }}></div>
                      <span style={{ fontSize: "0.75rem", color: slot.available ? "var(--color-success)" : "var(--color-error)", fontWeight: 600 }}>
                        {slot.available ? "Tersedia" : "Tidak Tersedia"}
                      </span>
                    </div>
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
