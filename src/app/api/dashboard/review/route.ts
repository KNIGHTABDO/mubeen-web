import { NextResponse } from "next/server";

const OCI_API_URL = "http://84.8.217.17/api";

export async function GET() {
  try {
    const response = await fetch(`${OCI_API_URL}/review`);
    if (!response.ok) throw new Error("OCI failed");
    const data = await response.json();
    return NextResponse.json(data);
  } catch (error) {
    return NextResponse.json({ error: "Failed to fetch review queue" }, { status: 500 });
  }
}
