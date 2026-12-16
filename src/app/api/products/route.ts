import { NextResponse } from "next/server";
import { getDb } from "@/lib/mongodb";
import { ALL_PRODUCTS } from "@/data/productsData";

export async function GET() {
  try {
    const db = await getDb();
    const products = await db
      .collection("products")
      .find({}, { projection: { _id: 0 } })
      .sort({ srNo: 1 })
      .toArray();

    if (products.length === 0) {
      return NextResponse.json(ALL_PRODUCTS);
    }
    return NextResponse.json(products);
  } catch {
    return NextResponse.json(ALL_PRODUCTS);
  }
}
