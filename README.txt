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

CONTACT FORM: FILES AND VOICE NOTES
- Visitors can attach files and record voice notes in the contact card (assets/js/contact.js).
- "Send by email" delivers them through functions/api/contact.js (Cloudflare Pages Function + Resend).
  Setup: Cloudflare Pages > Settings > Environment variables > add RESEND_API_KEY
  (optional: CONTACT_TO, CONTACT_FROM). Redeploy after adding it.
- Without that key (or on Vercel), phones use the share sheet to send the files to WhatsApp or email;
  desktops open the app with the text and offer the files to save and attach.
