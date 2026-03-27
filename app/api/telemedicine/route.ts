import { NextResponse } from 'next/server';

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { doctorId, datetimeSlot, consultationType } = body;

    // Simple validation
    if (!doctorId || !datetimeSlot) {
      return NextResponse.json(
        { error: "Missing required booking arguments (doctorId, datetimeSlot)." }, 
        { status: 400 }
      );
    }

    // Simulate Calendar Sync Latency (1.5s)
    await new Promise(resolve => setTimeout(resolve, 1500));

    // Mock successful booking creation
    // In production, connect to a PostgreSQL database (Prisma) or Google Calendar API
    const bookingReceipt = {
        bookingId: `BKNG-${Date.now().toString().slice(-6)}`,
        status: "CONFIRMED",
        paymentStatus: "PENDING_₹499",
        virtualLink: `https://ayush-ai.example.com/meet/${Date.now().toString(36)}`,
        message: "Your slot has been reserved. You will receive an SMS reminder 15 minutes prior."
    };

    return NextResponse.json({ 
      success: true, 
      data: bookingReceipt 
    }, { status: 200 });

  } catch (error) {
    console.error("Telemedicine API Error:", error);
    return NextResponse.json(
      { error: "Internal Server Error processing appointment transaction." }, 
      { status: 500 }
    );
  }
}
