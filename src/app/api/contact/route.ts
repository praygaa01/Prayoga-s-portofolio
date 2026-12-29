import { validateContact } from "@/lib/contact";

/**
 * Sends contact form messages by email through Resend (free plan is enough).
 * Needs RESEND_API_KEY and CONTACT_TO_EMAIL. See README.md.
 */
const WINDOW = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;
// Kept in memory per server instance: a light brake on repeat sends, not full protection.
const recent = new Map<string, number[]>();

function tooMany(ip: string) {
  const now = Date.now();
  if (recent.size > 1000) recent.clear();
  const times = (recent.get(ip) ?? []).filter((time) => now - time < WINDOW);
  times.push(now);
  recent.set(ip, times);
  return times.length > MAX_PER_WINDOW;
}

export async function POST(request: Request) {
  if (Number(request.headers.get("content-length") ?? 0) > 20_000) {
    return Response.json({ error: "This message is too long." }, { status: 413 });
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "The message could not be read." }, { status: 400 });
  }

  const { fields, errors } = validateContact(body);
  if (Object.keys(errors).length > 0) return Response.json({ errors }, { status: 400 });

  // People never see this field. Only bots fill it in.
  if ((body as Record<string, unknown>).website) {
    return Response.json({ error: "This message was blocked as spam." }, { status: 400 });
  }

  const key = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  if (!key || !to) {
    console.error("Contact form: set RESEND_API_KEY and CONTACT_TO_EMAIL.");
    return Response.json({ error: "The contact form is not connected yet." }, { status: 503 });
  }

  const ip = request.headers.get("x-forwarded-for")?.split(",")[0].trim() || "unknown";
  if (tooMany(ip)) {
    return Response.json({ error: "Too many messages. Try again in 10 minutes." }, { status: 429 });
  }

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: process.env.CONTACT_FROM_EMAIL || "Portfolio <onboarding@resend.dev>",
        to: [to],
        reply_to: fields.email,
        subject: `Portfolio: ${fields.subject}`,
        text: `${fields.message}\n\nFrom ${fields.name} <${fields.email}>`,
      }),
      signal: AbortSignal.timeout(10_000),
    });
    if (!response.ok) {
      console.error("Contact form: Resend answered", response.status, await response.text());
      return Response.json({ error: "The message could not be sent." }, { status: 502 });
    }
  } catch (error) {
    console.error("Contact form: Resend was unreachable", error);
    return Response.json({ error: "The message could not be sent." }, { status: 502 });
  }

  return Response.json({ sent: true });
}
