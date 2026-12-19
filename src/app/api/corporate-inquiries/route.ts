import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { ObjectId } from "mongodb";
import nodemailer from "nodemailer";
import { getDb } from "@/lib/mongodb";
import { SESSION_COOKIE_NAME } from "../auth/login/route";

export const dynamic = "force-dynamic";

async function sendCorporateInquiryEmail(payload: Record<string, unknown>) {
  const host = process.env.SMTP_HOST;
  const port = Number(process.env.SMTP_PORT || 587);
  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASS;
  const to = process.env.SMTP_TO || user;

  if (!host || !user || !pass || !to) return;

  const transporter = nodemailer.createTransport({
    host,
    port,
    secure: port === 465,
    auth: { user, pass },
  });

  await transporter.sendMail({
    from: `"Jyoti Umbrella Corporate" <${user}>`,
    to,
    subject: `New Corporate Custom Umbrella Inquiry — ${String(payload.companyName || payload.contactName || "Client")}`,
    html: `
      <h2>New Corporate Custom Umbrella Inquiry</h2>
      <p><strong>Contact Name:</strong> ${String(payload.contactName || "-")}</p>
      <p><strong>Company:</strong> ${String(payload.companyName || "-")}</p>
      <p><strong>Email:</strong> ${String(payload.email || "-")}</p>
      <p><strong>Phone:</strong> ${String(payload.phone || "-")}</p>
      <p><strong>Umbrella Model:</strong> ${String(payload.umbrellaModel || "-")}</p>
      <p><strong>Quantity:</strong> ${String(payload.quantity || "-")}</p>
      <p><strong>Print / Branding:</strong> ${String(payload.brandingType || "-")}</p>
      <p><strong>Requirements:</strong> ${String(payload.specialRequirements || "-")}</p>
    `,
  });
}

export async function GET() {
  const cookieStore = await cookies();
  const session = cookieStore.get(SESSION_COOKIE_NAME);
  if (!session || session.value !== "authenticated") {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const db = await getDb();
    const items = await db
      .collection("corporate_inquiries")
      .find({})
      .sort({ createdAt: -1 })
      .toArray();
    return NextResponse.json(items);
  } catch (err) {
    return NextResponse.json(
      { error: "Failed to fetch corporate inquiries", details: String(err) },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const db = await getDb();
    const doc = {
      ...body,
      createdAt: new Date(),
    };
    const result = await db.collection("corporate_inquiries").insertOne(doc);

    try {
      await sendCorporateInquiryEmail(body);
    } catch (mailErr) {
      console.error("SMTP email failed:", mailErr);
    }

    return NextResponse.json({ success: true, id: result.insertedId });
  } catch (err) {
    return NextResponse.json(
      { error: "Failed to submit corporate inquiry", details: String(err) },
      { status: 500 }
    );
  }
}

export async function DELETE(request: Request) {
  const cookieStore = await cookies();
  const session = cookieStore.get(SESSION_COOKIE_NAME);
  if (!session || session.value !== "authenticated") {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get("id");
    if (!id) {
      return NextResponse.json({ error: "Missing id" }, { status: 400 });
    }
    const db = await getDb();
    await db.collection("corporate_inquiries").deleteOne({ _id: new ObjectId(id) });
    return NextResponse.json({ success: true });
  } catch (err) {
    return NextResponse.json(
      { error: "Failed to delete corporate inquiry", details: String(err) },
      { status: 500 }
    );
  }
}
