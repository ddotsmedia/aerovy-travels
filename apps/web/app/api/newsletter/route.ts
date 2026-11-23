import { NextResponse } from "next/server";
import { z } from "zod";
import { consumeRate, getClientIp } from "@/lib/admin/rate-limit";
import { mutate, newId } from "@/lib/server/store";

// Newsletter signups are stored as enquiries with source "newsletter".
export async function POST(req: Request) {
  const wantsJson = (req.headers.get("content-type") ?? "").includes("json");
  const back = (ok: boolean, status = 200) =>
    wantsJson
      ? NextResponse.json({ ok }, { status })
      : NextResponse.redirect(new URL(ok ? "/?subscribed=1" : "/?subscribed=0", req.url), 303);

  if (!consumeRate("newsletter", getClientIp(req), 5, 60_000)) return back(false, 429);
  let email = "";
  try {
    if (wantsJson) email = String(((await req.json()) as { email?: string }).email ?? "");
    else email = String((await req.formData()).get("email") ?? "");
  } catch {
    return back(false, 400);
  }
  if (!z.string().email().max(120).safeParse(email).success) return back(false, 400);
  await mutate("inquiries", (rows) => {
    rows.unshift({
      id: newId(),
      createdAt: new Date().toISOString(),
      source: "newsletter",
      name: "Newsletter subscriber",
      phone: "",
      email,
      destination: "",
      dates: "",
      travellers: "",
      message: "",
      consent: true,
      status: "New",
    });
  });
  return back(true);
}
