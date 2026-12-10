// Vercel function: POST /api/upload
// Issues short-lived tokens so the browser can upload voice notes and files straight to Vercel Blob.
// Needs a Blob store connected to the project (Vercel dashboard > Storage > Blob); the token is added automatically.
import { handleUpload } from "@vercel/blob/client";

export default async function handler(req, res) {
  if (req.method !== "POST") return res.status(405).json({ error: "POST only" });
  try {
    const json = await handleUpload({
      body: req.body,
      request: req,
      onBeforeGenerateToken: async () => ({
        maximumSizeInBytes: 10 * 1024 * 1024,
        addRandomSuffix: true,
        allowedContentTypes: [
          "audio/*", "video/*", "image/*", "application/pdf", "text/plain", "text/csv", "application/zip",
          "application/msword", "application/vnd.openxmlformats-officedocument.*", "application/vnd.ms-excel", "application/vnd.ms-powerpoint"
        ],
      }),
      onUploadCompleted: async () => {},
    });
    return res.status(200).json(json);
  } catch (e) {
    return res.status(400).json({ error: "Upload not allowed" });
  }
}
