
import { NextResponse } from "next/server";
import db from "@/lib/db";

export const runtime = "nodejs";

// GET /api/profiles
export async function GET() {
  try {
    const profiles = db
      .prepare("SELECT * FROM profiles")
      .all();

    return NextResponse.json(profiles);
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      { error: "Failed to retrieve profiles" },
      { status: 500 }
    );
  }
}
