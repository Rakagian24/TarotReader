import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";

// Gunakan service role key untuk webhook (bypass RLS)
const supabaseAdmin = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
);

export async function POST(request: NextRequest) {
  // Verifikasi signature Midtrans (implementasi penuh saat integrasi payment)
  const body = await request.json();

  const {
    order_id,          // booking_id
    transaction_status,
    payment_type,
    gross_amount,
    transaction_id,
    fraud_status,
  } = body;

  // Mapping status Midtrans → status payment kita
  let paymentStatus: "pending" | "success" | "failed" | "refunded" = "pending";
  let bookingStatus: "pending" | "paid" | "completed" | "cancelled" = "pending";

  if (transaction_status === "capture" || transaction_status === "settlement") {
    if (fraud_status === "accept" || !fraud_status) {
      paymentStatus = "success";
      bookingStatus = "paid";
    } else {
      paymentStatus = "failed";
    }
  } else if (transaction_status === "cancel" || transaction_status === "deny" || transaction_status === "expire") {
    paymentStatus = "failed";
    bookingStatus = "cancelled";
  } else if (transaction_status === "refund") {
    paymentStatus = "refunded";
    bookingStatus = "cancelled";
  }

  // Upsert payment record
  const { error: paymentError } = await supabaseAdmin
    .from("payments")
    .upsert({
      booking_id: order_id,
      method: payment_type,
      amount: parseFloat(gross_amount),
      status: paymentStatus,
      transaction_ref: transaction_id,
    }, { onConflict: "booking_id" });

  if (paymentError) {
    console.error("Payment upsert error:", paymentError);
    return NextResponse.json({ error: paymentError.message }, { status: 500 });
  }

  // Update booking status
  const { error: bookingError } = await supabaseAdmin
    .from("bookings")
    .update({ status: bookingStatus })
    .eq("id", order_id);

  if (bookingError) {
    console.error("Booking update error:", bookingError);
    return NextResponse.json({ error: bookingError.message }, { status: 500 });
  }

  // Jika booking dibatalkan, bebaskan slot availability
  if (bookingStatus === "cancelled") {
    const { data: booking } = await supabaseAdmin
      .from("bookings")
      .select("availability_id")
      .eq("id", order_id)
      .single();

    if (booking?.availability_id) {
      await supabaseAdmin
        .from("reader_availability")
        .update({ status: "available" })
        .eq("id", booking.availability_id);
    }
  }

  return NextResponse.json({ received: true }, { status: 200 });
}
