import { NextResponse } from "next/server";
import { getDb } from "@/lib/mongodb";

const requiredFields = ["name", "phone", "service"];

export async function POST(request) {
  try {
    const payload = await request.json();
    const lead = {
      name: String(payload.name || "").trim(),
      phone: String(payload.phone || "").trim(),
      service: String(payload.service || "").trim(),
      message: String(payload.message || "").trim(),
      createdAt: new Date()
    };

    const missingField = requiredFields.find((field) => !lead[field]);
    if (missingField) {
      return NextResponse.json(
        { error: `${missingField} is required` },
        { status: 400 }
      );
    }

    const db = await getDb();
    await db.collection("leads").insertOne(lead);

    return NextResponse.json({ ok: true });
  } catch (error) {
    const message =
      error.message === "MONGODB_URI is not configured"
        ? "MongoDB is not configured yet"
        : "Could not save inquiry";

    return NextResponse.json({ error: message }, { status: 500 });
  }
}
