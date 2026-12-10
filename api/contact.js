// Vercel function: POST /api/contact  (JSON: {n, r, m, links:[{name,url,size}]})
// Emails the message and tap-to-open links to the uploaded voice notes and files, through Resend.
// Environment variables (Vercel > Settings > Environment Variables):
//   RESEND_API_KEY (required)   CONTACT_TO (optional, default ydkhailstones@gmail.com)   CONTACT_FROM (optional)
// Note: with Resend's default sender (onboarding@resend.dev), mail can only go to the address your Resend account was created with.
const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

export default async function handler(req, res) {
  if (req.method !== "POST") return res.status(405).json({ error: "POST only" });
  if (!process.env.RESEND_API_KEY) return res.status(503).json({ error: "Email is not configured" });
  const b = req.body || {};
  const n = String(b.n || "").trim().slice(0, 120), r = String(b.r || "").trim().slice(0, 120), m = String(b.m || "").trim().slice(0, 5000);
  if (!n || !r || !m) return res.status(400).json({ error: "Missing fields" });
  const links = (Array.isArray(b.links) ? b.links : []).slice(0, 8)
    .filter(l => l && /^https:\/\/[a-z0-9.-]+\.public\.blob\.vercel-storage\.com\//i.test(String(l.url)));
  const list = links.map(l => `<li><a href="${esc(l.url)}">${esc(l.name || "attachment")}</a></li>`).join("");
  const r2 = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { authorization: "Bearer " + process.env.RESEND_API_KEY, "content-type": "application/json" },
    body: JSON.stringify({
      from: process.env.CONTACT_FROM || "Hailstones Site <onboarding@resend.dev>",
      to: [process.env.CONTACT_TO || "ydkhailstones@gmail.com"],
      subject: `${r} | Enquiry from ${n}`,
      html: `<p><b>${esc(n)}</b> wrote via the website.</p><p><b>Reason:</b> ${esc(r)}</p><p style="white-space:pre-wrap">${esc(m)}</p>` + (list ? `<p><b>Voice notes and files:</b></p><ul>${list}</ul>` : "")
    })
  });
  return r2.ok ? res.status(200).json({ ok: true }) : res.status(502).json({ error: "Send failed" });
}
