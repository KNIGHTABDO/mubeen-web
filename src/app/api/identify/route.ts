import { NextRequest, NextResponse } from "next/server";

// OCI Instance Public IP (via Nginx proxy)
const OCI_API_URL = "http://84.8.217.17/api";

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData();
    const audioFile = formData.get("audio") as File;

    if (!audioFile) {
      return NextResponse.json(
        { error: "No audio file provided" },
        { status: 400 }
      );
    }

    // Forward to OCI Backend
    const ociFormData = new FormData();
    ociFormData.append("audio", audioFile);

    const response = await fetch(`${OCI_API_URL}/identify`, {
      method: "POST",
      body: ociFormData,
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error("OCI API Error:", errorText);
      return NextResponse.json(
        { error: "Identification service failed" },
        { status: response.status }
      );
    }

    const result = await response.json();
    return NextResponse.json(result);
  } catch (error) {
    console.error("Identify Route Error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
