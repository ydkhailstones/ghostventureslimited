// Cloudflare Pages Function: POST /api/contact
// Sends the message plus attachments (files and voice notes) by email through Resend.
// Setup (Cloudflare Pages > Settings > Environment variables):
//   RESEND_API_KEY  (required)  from https://resend.com
//   CONTACT_TO      (optional)  defaults to ydkhailstones@gmail.com
//   CONTACT_FROM    (optional)  defaults to "Hailstones Site <onboarding@resend.dev>"
const MAX_BYTES = 10 * 1024 * 1024;
const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const b64 = buf => { let s = "", b = new Uint8Array(buf); for (let i = 0; i < b.length; i += 0x8000) s += String.fromCharCode(...b.subarray(i, i + 0x8000)); return btoa(s); };
const json = (o, status = 200) => new Response(JSON.stringify(o), { status, headers: { "content-type": "application/json" } });

export async function onRequestPost({ request, env }) {
  if (!env.RESEND_API_KEY) return json({ error: "Email is not configured" }, 503);
  let form; try { form = await request.formData(); } catch { return json({ error: "Bad form" }, 400); }
  const n = String(form.get("n") || "").trim().slice(0, 120), r = String(form.get("r") || "").trim().slice(0, 120), m = String(form.get("m") || "").trim().slice(0, 5000);
  if (!n || !r || !m) return json({ error: "Missing fields" }, 400);
  const files = form.getAll("files").filter(f => f && typeof f === "object" && f.size > 0);
  let total = 0; const attachments = [];
  for (const f of files.slice(0, 8)) { total += f.size; if (total > MAX_BYTES) return json({ error: "Too large" }, 413); attachments.push({ filename: String(f.name || "file").slice(0, 120), content: b64(await f.arrayBuffer()) }); }
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { authorization: "Bearer " + env.RESEND_API_KEY, "content-type": "application/json" },
    body: JSON.stringify({
      from: env.CONTACT_FROM || "Hailstones Site <onboarding@resend.dev>",
      to: [env.CONTACT_TO || "ydkhailstones@gmail.com"],
      subject: `${r} | Enquiry from ${n}`,
      html: `<p><b>${esc(n)}</b> wrote via the website.</p><p><b>Reason:</b> ${esc(r)}</p><p style="white-space:pre-wrap">${esc(m)}</p><p>${attachments.length} attachment(s).</p>`,
      attachments
    })
  });
  return res.ok ? json({ ok: true }) : json({ error: "Send failed" }, 502);
}
