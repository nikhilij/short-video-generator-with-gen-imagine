import { NextResponse } from "next/server";
import { getAsset } from "../../../../lib/db/assets";

export async function GET(req, { params }) {
   const { id } = params;
   const asset = await getAsset(parseInt(id, 10));
   if (!asset) return NextResponse.json({ error: "Not found" }, { status: 404 });
   return NextResponse.json(asset);
}
