import { NextResponse } from 'next/server';

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { docType, docId } = body;

    if (!docId || docId.length < 10) {
      return NextResponse.json(
        { error: "Valid 10+ digit Document ID is required." }, 
        { status: 400 }
      );
    }

    // Simulate Government Database Query Latency (2.5s)
    await new Promise(resolve => setTimeout(resolve, 2500));

    // Mock Eligibility response
    // In production, plug in external Govt APIs (e.g. NDHM / ABHA / e-Shram)
    const eligibilityTier = docType === "Ayushman Bharat" ? "FULL_SUBSIDY" : "PARTIAL_SUBSIDY";

    const databaseCheck = {
        isEligible: true,
        tier: eligibilityTier,
        subsidyPercentage: eligibilityTier === "FULL_SUBSIDY" ? 100 : 40,
        remarks: "Clearance matched against Central Registry. Subsidy block successfully locked for current session."
    };

    return NextResponse.json({ 
      success: true, 
      data: databaseCheck 
    }, { status: 200 });

  } catch (error) {
    console.error("Subsidy API Error:", error);
    return NextResponse.json(
      { error: "Internal Server Error parsing government databases." }, 
      { status: 500 }
    );
  }
}
