import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

export async function GET(request: NextRequest) {
  const supabase = await createClient();
  const { searchParams } = new URL(request.url);

  const readerId = searchParams.get("reader_id");
  const date = searchParams.get("date");

  const query = supabase
    .from("reader_availability")
    .select("*")
    .eq("status", "available");

  if (readerId) query.eq("reader_id", readerId);
  if (date) query.eq("date", date);

  const { data, error } = await query.order("start_time");

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({ data });
}

export async function POST(request: NextRequest) {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = await request.json();
  const { service_id, date, time, client_notes } = body;

  if (!service_id || !date || !time) {
    return NextResponse.json({ error: "Missing required fields (service_id, date, time)" }, { status: 400 });
  }

  // Ambil Singleton Reader ID
  const { data: reader } = await supabase.from("readers").select("id").limit(1).single();
  if (!reader) {
    return NextResponse.json({ error: "Reader not found in database" }, { status: 500 });
  }
  const reader_id = reader.id;

  // Get client profile
  const { data: profile } = await supabase
    .from("profiles")
    .select("id")
    .eq("id", user.id)
    .single();

  if (!profile) {
    return NextResponse.json({ error: "Profile not found" }, { status: 404 });
  }

  // Auto-create and reserve availability slot on the fly
  const { data: availSlot, error: availError } = await supabase
    .from("reader_availability")
    .insert({
      reader_id,
      date,
      start_time: time.length === 5 ? `${time}:00` : time,
      end_time: `${parseInt(time.split(":")[0]) + 1}:00:00`, // roughly 1 hour later
      status: "booked"
    })
    .select()
    .single();

  if (availError || !availSlot) {
    return NextResponse.json({ error: availError?.message || "Failed to reserve timeslot" }, { status: 500 });
  }

  // Create booking using the newly generated availability slot
  const { data: booking, error: bookingError } = await supabase
    .from("bookings")
    .insert({
      client_id: user.id,
      reader_id,
      service_id,
      availability_id: availSlot.id,
      client_notes,
      status: "pending",
    })
    .select()
    .single();

  if (bookingError) {
    // Rollback availability if booking fails
    await supabase.from("reader_availability").delete().eq("id", availSlot.id);
    return NextResponse.json({ error: bookingError.message }, { status: 500 });
  }

  return NextResponse.json({ booking }, { status: 201 });
}
