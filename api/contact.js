const rateBuckets = new Map();
const RATE_LIMIT = 3;
const WINDOW_MS = 10 * 60 * 1000;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function json(res, status, body) {
  res.setHeader("Cache-Control", "no-store");
  return res.status(status).json(body);
}

function clientIp(req) {
  const forwarded = req.headers["x-forwarded-for"];
  if (typeof forwarded === "string" && forwarded.trim()) return forwarded.split(",")[0].trim();
  return req.socket?.remoteAddress || "unknown";
}

function isRateLimited(ip, now = Date.now()) {
  for (const [key, timestamps] of rateBuckets) {
    const fresh = timestamps.filter(time => now - time < WINDOW_MS);
    if (fresh.length) rateBuckets.set(key, fresh);
    else rateBuckets.delete(key);
  }
  const recent = rateBuckets.get(ip) || [];
  if (recent.length >= RATE_LIMIT) return true;
  recent.push(now);
  rateBuckets.set(ip, recent);
  return false;
}

module.exports = async function contactHandler(req, res) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return json(res, 405, { ok: false, error: "Method not allowed." });
  }

  let body = req.body;
  if (typeof body === "string") {
    try { body = JSON.parse(body); }
    catch { return json(res, 400, { ok: false, error: "Invalid request body." }); }
  }
  if (!body || typeof body !== "object" || Array.isArray(body)) {
    return json(res, 400, { ok: false, error: "Invalid request body." });
  }

  // Bots that fill the hidden honeypot are silently accepted and discarded.
  if (typeof body.website === "string" && body.website.trim()) {
    return json(res, 200, { ok: true });
  }

  const name = typeof body.name === "string" ? body.name.trim() : "";
  const email = typeof body.email === "string" ? body.email.trim() : "";
  const topic = typeof body.topic === "string" ? body.topic.trim() : "";
  const message = typeof body.message === "string" ? body.message.trim() : "";

  if (!name || name.length > 80 || !email || email.length > 254 || !EMAIL_RE.test(email) ||
      !topic || topic.length > 120 || message.length < 10 || message.length > 2000) {
    return json(res, 400, { ok: false, error: "Please check the required fields and try again." });
  }

  const ip = clientIp(req);
  if (isRateLimited(ip)) {
    return json(res, 429, { ok: false, error: "Too many messages from this connection. Please try again later." });
  }

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  if (!apiKey || !to) {
    return json(res, 503, { ok: false, error: "The contact service is not configured yet." });
  }

  const from = process.env.RESEND_FROM_EMAIL || "Swapnil Portfolio <onboarding@resend.dev>";
  const text = [
    "New portfolio enquiry",
    "",
    "Name: " + name,
    "Email: " + email,
    "Topic: " + topic,
    "",
    message
  ].join("\n");

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        "Authorization": "Bearer " + apiKey,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        from,
        to: [to],
        reply_to: email,
        subject: "Portfolio enquiry: " + topic,
        text
      })
    });
    if (!response.ok) {
      // Do not log request content or secrets; Resend's response can include provider diagnostics.
      return json(res, 502, { ok: false, error: "The email provider could not accept the message." });
    }
    return json(res, 200, { ok: true });
  } catch {
    return json(res, 502, { ok: false, error: "The email provider could not be reached." });
  }
};
