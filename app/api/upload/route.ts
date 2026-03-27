import { NextResponse } from 'next/server';

export async function POST(req: Request) {
  try {
    // In production, use `await req.formData()` to parse multipart form data
    // For this mock architecture, we assume JSON metadata or base64 String
    const body = await req.json();
    const { fileName, fileType, size } = body;

    if (!fileName) {
      return NextResponse.json(
        { error: "Invalid file payload. Filename is required." }, 
        { status: 400 }
      );
    }

    if (size > 10 * 1024 * 1024) {
      return NextResponse.json(
        { error: "File exceeds 10MB limit." }, 
        { status: 413 }
      );
    }

    // Simulate OCR / NLP Extraction latency (2s)
    await new Promise(resolve => setTimeout(resolve, 2000));

    // Mock OCR result data structure
    // Plug in AWS Textract, Google Cloud Vision, or Azure Document Intelligence later
    const mockExtraction = {
        title: `Processed: ${fileName}`,
        category: fileType?.includes("image") ? "Visual Scan" : "Lab Report",
        extractedTextSnippet: "Patient shows normal range of hemoglobin. Slight elevation in LDL cholesterol...",
        confidenceScore: 0.94,
        dateParsed: new Date().toISOString()
    };

    return NextResponse.json({ 
      success: true, 
      message: "File successfully vaulted and analyzed.",
      vaultId: `vlt_${Date.now()}`,
      data: mockExtraction 
    }, { status: 200 });

  } catch (error) {
    console.error("Upload API Error:", error);
    return NextResponse.json(
      { error: "Internal Server Error during file upload." }, 
      { status: 500 }
    );
  }
}
