// /api/contact.js: save the enquiry to the CRM, then email the message through Resend.
// Without Resend configured, the page opens the visitor's email app with the message filled in.
async function saveLead({ email, name, source, tags }) {
  const response = await fetch("https://api.nyvolz.com/api/v1/public/leads", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, source, tags: (tags || []).filter(Boolean).map((t) => String(t).slice(0, 100)).slice(0, 10), ...(name ? { name: String(name).slice(0, 200) } : {}) }),
    signal: AbortSignal.timeout(8000),
  });
  return response.ok;
}
export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  const { name, email, subject, message, company } = req.body || {};

  if (company) {
    return res.status(200).json({ success: true });
  }
  if (!/^\S+@\S+\.\S+$/.test(email || "") || !message || message.length > 5000) {
    return res.status(400).json({ error: "Email and message required" });
  }

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  const from = process.env.CONTACT_FROM_EMAIL || "ToolHearth <contact@toolhearth.com>";
  if (!apiKey || !to) {
    let saved = false;
    try {
      saved = await saveLead({ email: String(email).trim().toLowerCase(), name, source: "toolhearth.com", tags: ["contact", `subject: ${String(subject || "").slice(0, 80)}`] });
    } catch { /* the email fallback still works */ }
    return res.status(200).json({ success: true, saved, emailFallback: "support@toolhearth.com" });
  }

  const clean = (value, fallback = "") => String(value || fallback).replace(/[<>]/g, "").trim();
  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from,
      to: [to],
      reply_to: clean(email).toLowerCase(),
      subject: `[ToolHearth] ${clean(subject, "Website contact").slice(0, 120)}`,
      text: `Name: ${clean(name, "Anonymous")}\nEmail: ${clean(email)}\n\n${clean(message).slice(0, 5000)}`,
    }),
  });

  if (!response.ok) {
    return res.status(502).json({ error: "Message delivery failed" });
  }

  return res.status(200).json({
    success: true,
    message: "Thanks! We'll be in touch soon."
  });
}
