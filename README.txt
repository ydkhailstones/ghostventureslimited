HAILSTONES PORTFOLIO — OPTIMIZED STATIC SITE

Contents
- index.html — website entry point
- assets/css/site.css — original styles separated from HTML
- assets/js/main.js — main site interactions and project rendering
- assets/js/three-scene.js — original Three.js scene, preserved
- assets/js/intro.js — original intro scroll behavior
- assets/images/ — original images and project artwork, exported without altering image bytes
- assets/James_Oladipo_CV.pdf — original CV, extracted from the HTML

Vercel (standalone HTML)
- Framework preset: Other
- Build command: leave empty
- Output directory: .
- Install command: leave empty

Cloudflare Pages
- Framework preset: None
- Build command: leave empty
- Build output directory: .
- Root directory: repository root

Keep the folder structure intact when copying the files into GitHub.
The screenshot uploaded with the request was a browser error screenshot, not the requested anime character drinking from a cup. The original profile picture is preserved until the correct image is supplied.

CONTACT FORM: FILES AND VOICE NOTES (VERCEL)
- Visitors can attach files and record voice notes in the contact card (assets/js/contact.js).
- Files upload straight to Vercel Blob (api/upload.js); the WhatsApp message, X DM or email then carries tap-to-open links.
- "Send by email" also goes through api/contact.js, which emails you via Resend.
Setup on Vercel:
  1. Project > Storage > Create a Blob store (public) and connect it to this project. The token is added automatically.
  2. Project > Settings > Environment Variables: add RESEND_API_KEY (free at resend.com; sign up with the Gmail that should receive messages).
     Optional: CONTACT_TO, CONTACT_FROM.
  3. Redeploy. The repo needs package.json at its root (included) so Vercel installs @vercel/blob.
If uploads are unavailable, the form falls back to the share sheet or manual attaching.
