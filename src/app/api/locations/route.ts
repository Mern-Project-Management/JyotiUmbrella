import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { getDb } from "@/lib/mongodb";
import { SESSION_COOKIE_NAME } from "../auth/login/route";

export const dynamic = "force-dynamic";

export const DEFAULT_LOCATIONS = [
  {
    id: "vapi",
    name: "Vapi Flagship Manufacturing & Logistics",
    city: "Vapi",
    state: "Gujarat",
    category: "Manufacturing Hub",
    type: "MANUFACTURING HUB",
    x: 128,
    y: 432,
    tag: "Core Production Hub",
    address: "Phase II, GIDC Industrial Estate, Vapi, Gujarat 396195",
    phone: "+91 98251 00000",
    capacity: "50,000+ units / day",
    partners: "45+ Master Distributors",
    isPrimary: true,
  },
  {
    id: "valsad",
    name: "Valsad Regional Supply Depot",
    city: "Valsad",
    state: "Gujarat",
    category: "Regional Depot",
    type: "REGIONAL DEPOT",
    x: 124,
    y: 422,
    tag: "South Gujarat Depot",
    address: "Dharampur Highway Industrial Belt, Valsad, Gujarat 396001",
    phone: "+91 98251 11000",
    capacity: "Regional Stocking Hub",
    partners: "20+ Retail Partners",
  },
  {
    id: "silvassa",
    name: "Silvassa Processing & Raw Material Center",
    city: "Silvassa",
    state: "Dadra and Nagar Haveli",
    category: "Manufacturing Hub",
    type: "MANUFACTURING HUB",
    x: 137,
    y: 438,
    tag: "Precision Processing",
    address: "Piparia Industrial Estate, Silvassa, DNH 396230",
    phone: "+91 98251 22000",
    capacity: "Shaft & Rib Extrusion",
    partners: "Specialized Assembly",
  },
  {
    id: "sarigam",
    name: "Sarigam Coastal Depot",
    city: "Sarigam",
    state: "Gujarat",
    category: "Regional Depot",
    type: "REGIONAL DEPOT",
    x: 129,
    y: 442,
    tag: "Distribution Wing",
    address: "Sarigam Industrial Area, Umbergaon Taluka, Gujarat 396155",
    phone: "+91 98251 33000",
    capacity: "Rapid Transit Warehouse",
    partners: "18+ Distributors",
  },
  {
    id: "umbergaon",
    name: "Umbergaon Export & Warehousing Hub",
    city: "Umbergaon",
    state: "Gujarat",
    category: "Logistics Center",
    type: "LOGISTICS CENTER",
    x: 126,
    y: 450,
    tag: "Central Logistics",
    address: "GIDC Umbergaon, Coastal Industrial Belt, Gujarat 396171",
    phone: "+91 98251 44000",
    capacity: "Bulk Container Dispatch",
    partners: "All-India Freight Hub",
  },
  {
    id: "mumbai",
    name: "Mumbai Corporate Sales & Zonal Depot",
    city: "Mumbai",
    state: "Maharashtra",
    category: "Commercial Office",
    type: "COMMERCIAL OFFICE",
    x: 136,
    y: 474,
    tag: "HQ Commercial Center",
    address: "Commercial Hub, Andheri East / Fort, Mumbai, MH 400001",
    phone: "+91 22 2400 0000",
    capacity: "Executive & Showroom",
    partners: "80+ Dealer Touchpoints",
    isPrimary: true,
  },
  {
    id: "nashik",
    name: "Nashik Regional Distribution Center",
    city: "Nashik",
    state: "Maharashtra",
    category: "Regional Depot",
    type: "REGIONAL DEPOT",
    x: 165,
    y: 454,
    tag: "North Maharashtra Depot",
    address: "Ambad MIDC Industrial Zone, Nashik, Maharashtra 422010",
    phone: "+91 98251 55000",
    capacity: "15,000+ units reserve",
    partners: "25+ Stockists",
  },
  {
    id: "mp",
    name: "Madhya Pradesh Central Depot (Indore)",
    city: "Indore",
    state: "Madhya Pradesh",
    category: "Regional Depot",
    type: "REGIONAL DEPOT",
    x: 268,
    y: 342,
    tag: "Central India Gateway",
    address: "Sanwer Road Industrial Area, Sector C, Indore, MP 452015",
    phone: "+91 731 280 0000",
    capacity: "Central India Dispatch",
    partners: "35+ Active Distributors",
    isPrimary: true,
  },
  {
    id: "rajasthan",
    name: "Rajasthan Regional Depot (Jaipur)",
    city: "Jaipur",
    state: "Rajasthan",
    category: "Regional Depot",
    type: "REGIONAL DEPOT",
    x: 185,
    y: 255,
    tag: "Desert & Heritage Belt",
    address: "VKI Industrial Area, Road No. 9, Jaipur, Rajasthan 302013",
    phone: "+91 141 230 0000",
    capacity: "Full Canopy Range",
    partners: "30+ Retail Networks",
  },
  {
    id: "goa",
    name: "Goa Coastal & Leisure Supply Depot",
    city: "Goa",
    state: "Goa",
    category: "Regional Depot",
    type: "REGIONAL DEPOT",
    x: 152,
    y: 567,
    tag: "High-Monsoon Depot",
    address: "Pilerne Industrial Estate, Bardez, Goa 403511",
    phone: "+91 832 240 0000",
    capacity: "Marine & Heavy Rain Umbrella Stock",
    partners: "22+ Hospitality Partners",
  },
  {
    id: "kerala",
    name: "Kerala Monsoon Depot (Kochi)",
    city: "Kochi",
    state: "Kerala",
    category: "Regional Depot",
    type: "REGIONAL DEPOT",
    x: 206,
    y: 692,
    tag: "Heavy Monsoon Hub",
    address: "Kalamassery Industrial Zone, Kochi, Kerala 682033",
    phone: "+91 484 250 0000",
    capacity: "South Monsoon Inflow Depot",
    partners: "40+ South Distributors",
    isPrimary: true,
  },
  {
    id: "delhi",
    name: "Delhi NCR Northern Hub",
    city: "New Delhi",
    state: "Delhi",
    category: "Commercial Office",
    type: "COMMERCIAL OFFICE",
    x: 233,
    y: 220,
    tag: "North Zone Office",
    address: "Okhla Industrial Area Phase III, New Delhi 110020",
    phone: "+91 11 4100 0000",
    capacity: "Northern Distribution Office",
    partners: "50+ Retail Partners",
  },
  {
    id: "kolkata",
    name: "Kolkata Eastern Depot",
    city: "Kolkata",
    state: "West Bengal",
    category: "Regional Depot",
    type: "REGIONAL DEPOT",
    x: 485,
    y: 365,
    tag: "East Zone Gateway",
    address: "Howrah Industrial Belt, Kolkata, West Bengal 700001",
    phone: "+91 33 2200 0000",
    capacity: "Eastern India Zonal Supply",
    partners: "28+ Distributors",
  },
  {
    id: "bengaluru",
    name: "Bengaluru Tech & Retail Hub",
    city: "Bengaluru",
    state: "Karnataka",
    category: "Regional Depot",
    type: "REGIONAL DEPOT",
    x: 225,
    y: 615,
    tag: "South Tech Belt",
    address: "Peenya Industrial Area, Bengaluru, Karnataka 560058",
    phone: "+91 80 2800 0000",
    capacity: "South India Express Hub",
    partners: "35+ Premium Retailers",
  },
];

export async function GET() {
  try {
    const db = await getDb();
    const doc = await db.collection("locations").findOne({ _id: "main" as unknown as never });
    if (!doc || !Array.isArray(doc.items)) {
      return NextResponse.json(DEFAULT_LOCATIONS);
    }
    return NextResponse.json(doc.items);
  } catch {
    return NextResponse.json(DEFAULT_LOCATIONS);
  }
}

export async function PUT(request: Request) {
  const cookieStore = await cookies();
  const session = cookieStore.get(SESSION_COOKIE_NAME);
  if (!session || session.value !== "authenticated") {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const items = await request.json();
    const db = await getDb();
    await db.collection("locations").updateOne(
      { _id: "main" as unknown as never },
      { $set: { items, updatedAt: new Date() } },
      { upsert: true }
    );
    return NextResponse.json({ success: true, items });
  } catch (err) {
    return NextResponse.json(
      { error: "Failed to save locations", details: String(err) },
      { status: 500 }
    );
  }
}
