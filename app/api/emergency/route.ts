import { NextResponse } from 'next/server';

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { latitude, longitude, emergencyType } = body;

    if (!latitude || !longitude) {
      return NextResponse.json(
        { error: "Precise GPS coordinates are required for dispatch." }, 
        { status: 400 }
      );
    }

    // Simulate Emergency dispatch routing logic latency (1s)
    await new Promise(resolve => setTimeout(resolve, 1000));

    // Mock response simulating a database search for the nearest ambulance unit
    // In production, plug in Google Maps API Distance Matrix integration
    const dispatchNode = {
        dispatchId: `EMG-${Math.floor(Math.random() * 90000) + 10000}`,
        unitAssigned: "ALS Unit 402",
        estimatedETA: "3 MINS",
        distanceInKm: 1.2,
        triageCode: emergencyType || "UNKNOWN_CRITICAL",
        medicContact: "+91-98765-43210"
    };

    return NextResponse.json({ 
      success: true, 
      status: "DISPATCHED",
      data: dispatchNode 
    }, { status: 200 });

  } catch (error) {
    console.error("Emergency API Error:", error);
    return NextResponse.json(
      { error: "Internal Server Error in dispatch core." }, 
      { status: 500 }
    );
  }
}
