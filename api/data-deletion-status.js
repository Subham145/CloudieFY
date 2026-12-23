import { createHash } from "node:crypto";
import { cleanString, getSql, readBody, sendMethodNotAllowed, sendServerError } from "./_db.js";

export default async function handler(req, res) {
  if (req.method !== "POST") return sendMethodNotAllowed(res);
  const body = readBody(req);
  const requestReference = cleanString(body.requestReference, 40).toUpperCase();
  const trackingToken = cleanString(body.trackingToken, 200);
  if (!requestReference || trackingToken.length < 32 || trackingToken.length > 200) {
    return res.status(400).json({ success: false, message: "Enter the request reference and private tracking token." });
  }

  try {
    const sql = getSql();
    const tokenHash = createHash("sha256").update(trackingToken).digest("hex");
    const rows = await sql`
      SELECT request_reference, status, verification_status, created_at, updated_at, completed_at
      FROM public.data_deletion_requests
      WHERE upper(request_reference) = ${requestReference}
        AND tracking_token_hash = ${tokenHash}
      LIMIT 1
    `;
    if (!rows[0]) return res.status(404).json({ success: false, message: "No matching request was found. Check both values and try again." });
    return res.status(200).json({
      success: true,
      request: {
        requestReference: rows[0].request_reference,
        status: rows[0].status,
        verificationStatus: rows[0].verification_status,
        createdAt: rows[0].created_at,
        updatedAt: rows[0].updated_at,
        completedAt: rows[0].completed_at,
      },
    });
  } catch (error) {
    return sendServerError(res, error);
  }
}
