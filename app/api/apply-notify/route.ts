import { NextRequest, NextResponse } from "next/server"

export const runtime = "nodejs"

const TOKEN = process.env.TELEGRAM_BOT_TOKEN || ""
const ADMINS = (process.env.ADMIN_TELEGRAM_IDS || "").split(",").map((s) => s.trim()).filter(Boolean)

// Very small spam guard (per server instance): at most 5 messages per IP every 10 minutes.
const hits = new Map<string, number[]>()
function tooMany(ip: string) {
  const now = Date.now()
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < 10 * 60 * 1000)
  recent.push(now)
  hits.set(ip, recent)
  return recent.length > 5
}

const clean = (v: unknown, max: number) => (typeof v === "string" ? v.replace(/\s+/g, " ").trim().slice(0, max) : "")

// Sends a Telegram message to the school admins each time the application form is filled.
export async function POST(req: NextRequest) {
  if (!TOKEN || ADMINS.length === 0) return NextResponse.json({ ok: false }, { status: 500 })
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown"
  if (tooMany(ip)) return NextResponse.json({ ok: false }, { status: 429 })

  let body: any
  try {
    body = await req.json()
  } catch {
    return NextResponse.json({ ok: false }, { status: 400 })
  }
  const first = clean(body.firstName, 60)
  const last = clean(body.lastName, 60)
  const phone = clean(body.phone, 30)
  const cls = clean(body.classApplyingFor, 30)
  const message = clean(body.message, 800)
  if (!first || !phone) return NextResponse.json({ ok: false }, { status: 400 })

  const text = `New application on the website\n\nName: ${first} ${last}\nPhone: ${phone}\nClass: ${cls || "-"}\nMessage: ${message || "-"}`
  const results = await Promise.all(
    ADMINS.map((id) =>
      fetch(`https://api.telegram.org/bot${TOKEN}/sendMessage`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ chat_id: id, text }),
      })
        .then((r) => r.ok)
        .catch(() => false),
    ),
  )
  const ok = results.some(Boolean)
  return NextResponse.json({ ok }, { status: ok ? 200 : 502 })
}
