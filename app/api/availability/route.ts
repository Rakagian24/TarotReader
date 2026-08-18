import { createClient } from "@supabase/supabase-js";
import { NextResponse } from "next/server";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

// Initialize singleton client for Edge/API usage
const supabase = createClient(supabaseUrl, supabaseAnonKey);

const timeSlots = Array.from({ length: 24 }, (_, i) => `${i.toString().padStart(2, "0")}:00`);

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const date = searchParams.get("date");

  if (!date) {
    return NextResponse.json({ error: "Date is required" }, { status: 400 });
  }

  // Ambil Singleton Reader ID
  const { data: reader } = await supabase.from("readers").select("id").limit(1).single();

  if (!reader) {
    return NextResponse.json({ error: "No reader found" }, { status: 404 });
  }

  // Fetch all availability records for this date
  const { data: records, error } = await supabase
    .from("reader_availability")
    .select("start_time, status")
    .eq("reader_id", reader.id)
    .eq("date", date);

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  // Check for full-day block (status full_day_blocked)
  const fullDayBlock = records?.find(r => r.status === "full_day_blocked");

  const slots = timeSlots.map(time => {
    // If full day is blocked, everything is unavailable
    if (fullDayBlock) {
      return { time, available: false, status: "unavailable" };
    }

    // Find if there's a specific block or booking for this time
    // the DB stores "09:00:00", so we check startsWith or substring
    const record = records?.find(r => r.start_time.startsWith(time));
    
    if (record) {
      // If it exists in the table, it's either booked or unavailable
      return { time, available: false, status: record.status };
    }

    // By default, if no record exists, it is available!
    return { time, available: true, status: "available" };
  });

  return NextResponse.json({ date, slots, fullDayBlocked: !!fullDayBlock });
}
