// /api/subscribe.js: save email signups to the shared CRM (Nyvolz lead service).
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
  const { email, company, source } = req.body || {};
  if (company) return res.status(200).json({ success: true });
  if (!/^\S+@\S+\.\S+$/.test(email || "")) {
    return res.status(400).json({ error: "Valid email required" });
  }
  try {
    const ok = await saveLead({ email: String(email).trim().toLowerCase(), source: "toolhearth.com", tags: [String(source || "newsletter")] });
    if (!ok) return res.status(502).json({ error: "Signup could not be saved" });
    return res.status(200).json({ success: true, message: "You are on the list." });
  } catch {
    return res.status(502).json({ error: "Signup could not be saved" });
  }
}
