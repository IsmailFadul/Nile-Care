import { NextResponse } from "next/server";
import { db } from "@/lib/db";

// -------------------------
// GET /api/patients
// Read all patients
// -------------------------
export async function GET() {
  try {
    const [rows] = await db.query("SELECT * FROM patients");
    return NextResponse.json(rows);
  } catch (error) {
    return NextResponse.json({ error: "Failed to fetch patients" }, { status: 500 });
  }
}

// -------------------------
// POST /api/patients
// Create a new patient
// -------------------------
export async function POST(req: Request) {
  try {
    const body = await req.json();
    
    const { full_name, gender, date_of_birth, email, phone } = body;

    const [result]: any = await db.query(
      `INSERT INTO patients (full_name, gender, date_of_birth, email, phone)
       VALUES (?, ?, ?, ?, ?)`,
      [full_name, gender, date_of_birth, email, phone]
    );

    return NextResponse.json({ id: result.insertId });
  } catch (error) {
    return NextResponse.json({ error: "Failed to create patient" }, { status: 500 });
  }
}

// -------------------------
// PUT /api/patients?id=123
// Update an existing patient
// -------------------------
export async function PUT(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const id = searchParams.get("id");
    if (!id) return NextResponse.json({ error: "Missing patient ID" }, { status: 400 });

    const body = await req.json();
    const { full_name, gender, date_of_birth, email, phone } = body;

    await db.query(
      `UPDATE patients SET full_name=?, gender=?, date_of_birth=?, email=?, phone=? 
       WHERE patient_id=?`,
      [full_name, gender, date_of_birth, email, phone, id]
    );

    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json({ error: "Failed to update patient" }, { status: 500 });
  }
}

// -------------------------
// DELETE /api/patients?id=123
// Delete a patient
// -------------------------
export async function DELETE(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const id = searchParams.get("id");
    if (!id) return NextResponse.json({ error: "Missing patient ID" }, { status: 400 });

    await db.query(
      "DELETE FROM patients WHERE patient_id=?",
      [id]
    );

    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json({ error: "Failed to delete patient" }, { status: 500 });
  }
}
