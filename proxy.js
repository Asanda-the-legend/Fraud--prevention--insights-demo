import { NextResponse } from "next/server";
import { supabaseServer } from "@/utils/supabaseServer";

export async function proxy(req) {
  const supabase = supabaseServer;
  const url = new URL(req.url);
  const pathname = url.pathname;

  // Only protect admin and dashboard routes
  if (pathname.startsWith("/admin") || pathname.startsWith("/dashboard")) {
    const { data, error } = await supabase.auth.getUser();

    if (error || !data.user) {
      if (pathname !== "/login") {
        return NextResponse.redirect(new URL("/login", req.url));
      }
    }
  }

  return NextResponse.next();
}