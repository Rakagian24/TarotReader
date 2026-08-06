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
  const { reader_id, service_id, availability_id, client_notes } = body;

  if (!reader_id || !service_id || !availability_id) {
    return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
  }

  // Get client profile
  const { data: profile } = await supabase
    .from("profiles")
    .select("id")
    .eq("id", user.id)
    .single();

  if (!profile) {
    return NextResponse.json({ error: "Profile not found" }, { status: 404 });
  }

  // Create booking
  const { data: booking, error: bookingError } = await supabase
    .from("bookings")
    .insert({
      client_id: user.id,
      reader_id,
      service_id,
      availability_id,
      client_notes,
      status: "pending",
    })
    .select()
    .single();

  if (bookingError) {
    return NextResponse.json({ error: bookingError.message }, { status: 500 });
  }

  // Mark availability as booked
  await supabase
    .from("reader_availability")
    .update({ status: "booked" })
    .eq("id", availability_id);

  return NextResponse.json({ booking }, { status: 201 });
}
