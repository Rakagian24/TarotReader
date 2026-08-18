"use client";

import { useEffect, useState } from "react";
import Card from "@/components/ui/Card";
import Button from "@/components/ui/Button";
import { createClient } from "@/lib/supabase/client";

const supabase = createClient();

interface SlotStatus {
  time: string;
  available: boolean;
  status: string;
}

const timeSlots = Array.from({ length: 24 }, (_, i) => `${i.toString().padStart(2, "0")}:00`);
const daysOfWeek = ["Sen", "Sel", "Rab", "Kam", "Jum", "Sab", "Min"];
const monthNames = ["Januari", "Februari", "Maret", "April", "Mei", "Juni", "Juli", "Agustus", "September", "Oktober", "November", "Desember"];

export default function AdminJadwalPage() {
  const [readerId, setReaderId] = useState<string>("");
  
  // Calendar state
  const today = new Date();
  const [currentDate, setCurrentDate] = useState(new Date(today.getFullYear(), today.getMonth(), 1));
  const [selectedDateStr, setSelectedDateStr] = useState<string | null>(today.toISOString().split("T")[0]);
  
  // Availability state
  const [loading, setLoading] = useState(false);
  const [slotsData, setSlotsData] = useState<SlotStatus[]>([]);
  const [fullDayBlocked, setFullDayBlocked] = useState(false);

  useEffect(() => {
    fetchReader();
  }, []);

  useEffect(() => {
    if (selectedDateStr && readerId) {
      fetchAvailability(selectedDateStr);
    }
  }, [selectedDateStr, readerId]);

  const fetchReader = async () => {
    const { data: reader } = await supabase.from("readers").select("id").limit(1).single();
    if (reader) setReaderId(reader.id);
  };

  const fetchAvailability = async (dateStr: string) => {
    setLoading(true);
    try {
      const res = await fetch(`/api/availability?date=${dateStr}`);
      const data = await res.json();
      setSlotsData(data.slots || []);
      setFullDayBlocked(data.fullDayBlocked || false);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  const handlePrevMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1, 1));
  };

  const handleNextMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 1));
  };

  // Generate calendar days
  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  let firstDay = new Date(year, month, 1).getDay();
  firstDay = firstDay === 0 ? 6 : firstDay - 1;

  const blanks = Array.from({ length: firstDay }, (_, i) => i);
  const days = Array.from({ length: daysInMonth }, (_, i) => i + 1);

  const isPast = (day: number) => {
    const checkDate = new Date(year, month, day);
    const todayReset = new Date(today.getFullYear(), today.getMonth(), today.getDate());
    return checkDate < todayReset;
  };

  const handleDateClick = (day: number) => {
    if (isPast(day)) return;
    const dateObj = new Date(Date.UTC(year, month, day));
    const dateStr = dateObj.toISOString().split("T")[0];
    setSelectedDateStr(dateStr);
  };

  const handleToggleFullDay = async () => {
    if (!selectedDateStr || !readerId) return;
    
    const confirmMsg = fullDayBlocked 
      ? "Buka kembali jadwal untuk seharian penuh ini?" 
      : "Tutup jadwal untuk seharian penuh ini? Semua jam akan ditandai Tidak Tersedia.";
      
    if (!confirm(confirmMsg)) return;
    
    setLoading(true);
    
    if (fullDayBlocked) {
      // Hapus block full-day (status full_day_blocked)
      await supabase
        .from("reader_availability")
        .delete()
        .eq("reader_id", readerId)
        .eq("date", selectedDateStr)
        .eq("status", "full_day_blocked");
    } else {
      // Tambah block full-day
      await supabase
        .from("reader_availability")
        .insert({
          reader_id: readerId,
          date: selectedDateStr,
          start_time: "00:00:00",
          end_time: "23:59:59",
          status: "full_day_blocked"
        });
    }
    
    fetchAvailability(selectedDateStr);
  };

  const handleToggleSlot = async (slot: SlotStatus) => {
    if (!selectedDateStr || !readerId) return;
    
    if (fullDayBlocked) {
      alert("Hari ini sedang ditutup seharian penuh. Buka hari ini terlebih dahulu untuk mengatur jam satuan.");
      return;
    }
    
    if (!slot.available && slot.status === "booked") {
      alert("Slot ini sudah di-booking oleh klien. Tidak bisa diubah.");
      return;
    }

    setLoading(true);
    
    if (slot.available) {
      // Kalau available, berarti belum ada row. Kita block jam ini (unavailable)
      // Hitung end_time (asumsi 1 jam dari start)
      const [h, m] = slot.time.split(":");
      const startD = new Date(2000, 1, 1, parseInt(h), parseInt(m));
      startD.setHours(startD.getHours() + 1);
      const end_time = `${startD.getHours().toString().padStart(2, "0")}:${startD.getMinutes().toString().padStart(2, "0")}:00`;
      
      await supabase
        .from("reader_availability")
        .insert({
          reader_id: readerId,
          date: selectedDateStr,
          start_time: `${slot.time}:00`,
          end_time: end_time,
          status: "unavailable"
        });
    } else {
      // Kalau unavailable (karena di-block admin), kita hapus row nya supaya jadi available lagi
      await supabase
        .from("reader_availability")
        .delete()
        .eq("reader_id", readerId)
        .eq("date", selectedDateStr)
        .like("start_time", `${slot.time}%`)
        .eq("status", "unavailable");
    }
    
    fetchAvailability(selectedDateStr);
  };

  return (
    <div className="max-w-6xl mx-auto">
      <div className="flex items-center gap-3 mb-8">
        <div style={{ fontSize: "2rem" }}>🗓️</div>
        <div>
          <h1 style={{ fontFamily: "var(--font-cinzel), serif", fontSize: "1.8rem" }}>Kelola Jadwal & Ketersediaan</h1>
          <p style={{ color: "var(--color-text-muted)", fontSize: "0.9rem" }}>
            Jadwal secara default adalah <b>Tersedia</b>. Anda dapat mematikan hari penuh atau jam tertentu yang Anda inginkan (misal hari libur atau jam istirahat).
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Kolom Kiri: Kalender */}
        <Card className="flex flex-col">
          <div className="flex justify-between items-center mb-6">
            <Button variant="outline" size="sm" onClick={handlePrevMonth}>&larr;</Button>
            <h2 style={{ fontFamily: "var(--font-cinzel), serif", fontSize: "1.2rem", color: "var(--color-gold)" }}>
              {monthNames[month]} {year}
            </h2>
            <Button variant="outline" size="sm" onClick={handleNextMonth}>&rarr;</Button>
          </div>
          
          <div className="grid grid-cols-7 gap-1 mb-2">
            {daysOfWeek.map((day) => (
              <div key={day} className="text-center text-xs font-bold text-gray-400">{day}</div>
            ))}
          </div>
          
          <div className="grid grid-cols-7 gap-1 md:gap-2">
            {blanks.map((b) => <div key={b} className="aspect-square opacity-10"></div>)}
            {days.map((day) => {
              const past = isPast(day);
              const dateObj = new Date(Date.UTC(year, month, day));
              const dateStr = dateObj.toISOString().split("T")[0];
              const isSelected = selectedDateStr === dateStr;
              const todayFlag = day === today.getDate() && month === today.getMonth() && year === today.getFullYear();
              
              return (
                <button
                  key={day}
                  onClick={() => handleDateClick(day)}
                  disabled={past}
                  className={`
                    aspect-square flex flex-col items-center justify-center rounded-md border text-sm transition-all
                    ${past ? "opacity-30 cursor-not-allowed bg-black/20" : "hover:border-[var(--color-gold)] cursor-pointer"}
                    ${isSelected ? "bg-[var(--color-gold-glow)] border-[var(--color-gold)] text-[var(--color-gold)] font-bold" : "border-[var(--color-border-subtle)] bg-[var(--color-surface-hover)]"}
                  `}
                >
                  {day}
                  {todayFlag && <div className="w-1.5 h-1.5 rounded-full bg-[var(--color-gold)] mt-1"></div>}
                </button>
              );
            })}
          </div>
        </Card>

        {/* Kolom Kanan: Pengaturan Jam */}
        <Card>
          <h2 style={{ fontFamily: "var(--font-cinzel), serif", fontSize: "1.3rem", marginBottom: "0.5rem" }}>
            Status Tanggal: <span style={{ color: "var(--color-gold)" }}>{selectedDateStr}</span>
          </h2>
          
          {!selectedDateStr ? (
            <p className="text-gray-500 mt-4">Pilih tanggal di kalender untuk mengatur jam.</p>
          ) : (
            <div className="mt-6 flex flex-col gap-6">
              
              {/* Full Day Toggle */}
              <div className="p-5 rounded-lg border border-[var(--color-border-subtle)] bg-black/20 flex justify-between items-center">
                <div>
                  <h3 className="font-bold text-[var(--color-text-primary)]">Libur Seharian</h3>
                  <p className="text-sm text-[var(--color-text-muted)] mt-1">Tutup semua jadwal sesi pada tanggal ini.</p>
                </div>
                <button 
                  onClick={handleToggleFullDay}
                  disabled={loading}
                  className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none ${fullDayBlocked ? 'bg-[var(--color-error)]' : 'bg-gray-600'}`}
                >
                  <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${fullDayBlocked ? 'translate-x-6' : 'translate-x-1'}`} />
                </button>
              </div>

              {/* Slot Toggles */}
              <div>
                <h3 className="font-bold text-[var(--color-text-primary)] mb-3">Atur Per Jam</h3>
                {loading ? (
                  <div className="py-8 text-center text-[var(--color-text-muted)] animate-pulse">Memuat data...</div>
                ) : (
                  <div className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-4 gap-3 max-h-[60vh] overflow-y-auto pr-2">
                    {slotsData.map((slot) => {
                      const isBooked = !slot.available && slot.status === "booked";
                      const isBlocked = !slot.available && slot.status === "unavailable";
                      const isAvailable = slot.available;
                      
                      return (
                        <div 
                          key={slot.time}
                          className={`flex items-center justify-between p-3 rounded-md border transition-all ${
                            isBooked ? "bg-[var(--color-gold-glow)] border-[var(--color-gold)]" :
                            isBlocked ? "bg-red-900/10 border-red-900/30 opacity-70" :
                            "bg-[var(--color-surface)] border-[var(--color-border-subtle)]"
                          }`}
                        >
                          <div className="flex flex-col">
                            <span className="font-bold">{slot.time} WIB</span>
                            <span className="text-xs mt-0.5" style={{ 
                              color: isBooked ? "var(--color-gold)" : isBlocked ? "var(--color-error)" : "var(--color-success)" 
                            }}>
                              {isBooked ? "🔮 Dibooking Klien" : isBlocked ? "Tutup" : "Tersedia"}
                            </span>
                          </div>
                          
                          {/* Toggle switch for slots */}
                          {!isBooked && (
                            <button 
                              onClick={() => handleToggleSlot(slot)}
                              disabled={loading || fullDayBlocked}
                              className={`relative inline-flex h-5 w-9 items-center rounded-full transition-colors focus:outline-none ${
                                !isAvailable ? 'bg-[var(--color-error)]' : 'bg-[var(--color-success)]'
                              } ${fullDayBlocked ? 'opacity-50 cursor-not-allowed' : ''}`}
                            >
                              <span className={`inline-block h-3 w-3 transform rounded-full bg-white transition-transform ${!isAvailable ? 'translate-x-1' : 'translate-x-5'}`} />
                            </button>
                          )}
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>

            </div>
          )}
        </Card>
      </div>
    </div>
  );
}
