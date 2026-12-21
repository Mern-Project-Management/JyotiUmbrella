import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { getDb } from "@/lib/mongodb";
import { SESSION_COOKIE_NAME } from "../auth/login/route";

export const dynamic = "force-dynamic";

const DEFAULT_CONTACT_PAGE = {
  key: "contact-us",
  bannerTitle: "Contact Us",
  bannerSubtitle: "Get in Touch",
  bannerDescription:
    "Have questions about our umbrellas, custom manufacturing, or corporate gifting? We're here to help you weather every forecast.",
  bannerImage: "/banner3.png",
  sectionBadge: "CONNECT WITH US",
  sectionTitle: "Let’s Start a",
  sectionHighlight: "Conversation.",
  sectionDescription:
    "Whether you need bulk distribution, bespoke canopy branding, or quick retail assistance, our dedicated team is at your service.",
  phonePrimary: "+91 98200 00000",
  phoneSecondary: "+91 (22) 2345 6789",
  phoneHours: "Mon to Sat, 9:30 AM – 6:30 PM IST",
  emailPrimary: "info@jyotiumbrella.com",
  emailSecondary: "sales@jyotiumbrella.com",
  emailNote: "Expect a response within 2–4 business hours",
  addressLabel: "HEADQUARTERS & WORKS",
  addressTitle: "Jyoti Umbrella Manufacturing Unit",
  addressLines: "Industrial Area, Phase-II, Mumbai, Maharashtra - 400001, India",
  mapDirectionsUrl: "https://maps.google.com/?q=Mumbai,Maharashtra,India",
  trustBadges: "Direct Factory, Pan-India Delivery, OEM Support",
  formBadge: "SEND US A MESSAGE",
  formTitle: "How Can We Help You?",
  formDescription: "Fill out the form below and our dedicated umbrella consultant will get back to you shortly.",
  subjects: ["General Inquiry", "Bulk / Wholesale Order", "Corporate Gifting", "Custom Branding", "Retail Support"],
};

export async function GET() {
  try {
    const db = await getDb();
    const col = db.collection("contact_page_content");
    let doc = await col.findOne({ key: "contact-us" });
    if (!doc) {
      const now = new Date();
      await col.updateOne(
        { key: "contact-us" },
        { $setOnInsert: { ...DEFAULT_CONTACT_PAGE, createdAt: now, updatedAt: now } },
        { upsert: true }
      );
      doc = await col.findOne({ key: "contact-us" });
    }
    return NextResponse.json({ success: true, data: doc });
  } catch (err) {
    return NextResponse.json({ success: false, message: String(err) }, { status: 500 });
  }
}

export async function PUT(request: Request) {
  const cookieStore = await cookies();
  const session = cookieStore.get(SESSION_COOKIE_NAME);
  if (!session || session.value !== "authenticated") {
    return NextResponse.json({ success: false, message: "Unauthorized" }, { status: 401 });
  }
  try {
    const body = await request.json();
    const { _id, key, createdAt, ...updates } = body;
    void _id;
    void key;
    void createdAt;
    const db = await getDb();
    await db.collection("contact_page_content").updateOne(
      { key: "contact-us" },
      { $set: { ...updates, key: "contact-us", updatedAt: new Date() } },
      { upsert: true }
    );
    const updated = await db.collection("contact_page_content").findOne({ key: "contact-us" });
    return NextResponse.json({ success: true, data: updated });
  } catch (err) {
    return NextResponse.json({ success: false, message: String(err) }, { status: 500 });
  }
}
