import { NextRequest, NextResponse } from "next/server";

const OCI_API_URL = "http://84.8.217.17/api";

export async function POST(request: NextRequest) {
  try {
    const { submissionId, reciterName } = await request.json();

    const formData = new FormData();
    formData.append("submission_id", submissionId);
    formData.append("reciter_name", reciterName);

    const response = await fetch(`${OCI_API_URL}/index-manual`, {
      method: "POST",
      body: formData,
    });

    if (!response.ok) throw new Error("OCI failed");
    const data = await response.json();
    return NextResponse.json(data);
  } catch (error) {
    return NextResponse.json({ error: "Failed to index reciter" }, { status: 500 });
  }
}
