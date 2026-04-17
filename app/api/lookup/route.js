import { NextResponse } from "next/server";
import { supabaseServer } from "@/utils/supabaseServer";

export async function GET(req) {
  try {
    const { searchParams } = new URL(req.url);
    const identifier = searchParams.get("identifier");

    if (!identifier) {
      return NextResponse.json(
        { error: "Missing identifier" },
        { status: 400 }
      );
    }

    // Query devices table by IMEI/UUID/Serial
    const { data, error } = await supabaseServer
      .from("devices")
      .select("*")
      .or(`imei.eq.${identifier},uuid.eq.${identifier},serial.eq.${identifier}`)
      .limit(1);

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    if (!data || data.length === 0) {
      return NextResponse.json({ asset: null }, { status: 404 });
    }

    return NextResponse.json({ asset: data[0] }, { status: 200 });
  } catch (err) {
    console.error("❌ Lookup route failed:", err.message);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}