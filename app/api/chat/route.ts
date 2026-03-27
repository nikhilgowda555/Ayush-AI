import { NextResponse } from 'next/server';

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { message, history } = body;

    if (!message) {
      return NextResponse.json(
        { error: "Message is required array to process." }, 
        { status: 400 }
      );
    }

    // Simulate AI inference latency (1.5s)
    await new Promise(resolve => setTimeout(resolve, 1500));

    // Mock AI response logic 
    // In production, plug in OpenAI/Gemini API here
    const mockResponse = {
      role: "ai",
      content: `Based on your symptoms described ("${message.substring(0, 30)}..."), I'm analyzing potential clinical pathways. The algorithm indicates signs of potential fatigue or mild viral infection, but this requires confirmation.`,
      structuredData: {
        riskLevel: "Low to Moderate",
        confidence: "84%",
        nextSteps: ["Rest and hydration", "Monitor temperature", "Consult GP if symptoms persist > 48hrs"]
      }
    };

    return NextResponse.json({ success: true, data: mockResponse }, { status: 200 });

  } catch (error) {
    console.error("Chat API Error:", error);
    return NextResponse.json(
      { error: "Internal Server Error during inference." }, 
      { status: 500 }
    );
  }
}
