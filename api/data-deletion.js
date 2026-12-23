import { createHash, randomBytes } from "node:crypto";
import { cleanString, getSql, isValidEmail, readBody, sendMethodNotAllowed, sendServerError } from "./_db.js";

const allowedTypes = new Set(["personal_data_deletion", "whatsapp_data_deletion", "whatsapp_account_disconnection", "account_deletion", "other"]);

export default async function handler(req, res) {
  if (req.method !== "POST") return sendMethodNotAllowed(res);
  const body = readBody(req);
  if (cleanString(body.website, 200)) return res.status(200).json({ success: true, message: "Request received." });

  const fullName = cleanString(body.fullName, 120);
  const email = cleanString(body.email, 254).toLowerCase();
  const phone = cleanString(body.phone, 24);
  const whatsappNumber = cleanString(body.whatsappNumber, 24);
  const businessName = cleanString(body.businessName, 160);
  const requestType = cleanString(body.requestType, 40);
  const details = cleanString(body.details, 2000);
  if (!fullName || !isValidEmail(email) || !allowedTypes.has(requestType)) {
    return res.status(400).json({ success: false, message: "Please provide a valid name, email address and request type." });
  }

  try {
    const sql = getSql();
    const recent = await sql`
      SELECT count(*)::int AS total FROM public.data_deletion_requests
      WHERE lower(email) = ${email} AND created_at > now() - interval '1 hour'
    `;
    if ((recent[0]?.total || 0) >= 3) {
      return res.status(429).json({ success: false, message: "A request was recently submitted using this email. Please contact info@cloudiefy.com if you need assistance." });
    }

    const trackingToken = randomBytes(32).toString("base64url");
    const trackingTokenHash = createHash("sha256").update(trackingToken).digest("hex");
    const created = await sql`
      WITH inserted AS (
        INSERT INTO public.data_deletion_requests
          (full_name, email, phone, whatsapp_number, business_name, request_type, details, tracking_token_hash)
        VALUES
          (${fullName}, ${email}, ${phone || null}, ${whatsappNumber || null},
           ${businessName || null}, ${requestType}, ${details || null}, ${trackingTokenHash})
        RETURNING id, request_reference, status, verification_status, created_at
      ),
      logged AS (
        INSERT INTO public.deletion_request_events (request_id, event_type, new_status, actor_type, note)
        SELECT id, 'submitted', status, 'requester', 'Submitted through the Cloudiefy website.'
        FROM inserted RETURNING id
      )
      SELECT id, request_reference, status, verification_status, created_at FROM inserted
    `;
    if (!created[0]) throw new Error("Deletion request insert returned no record.");
    return res.status(201).json({
      success: true,
      message: "Your request has been recorded for review.",
      requestReference: created[0].request_reference,
      trackingToken,
      status: created[0].status,
      verificationStatus: created[0].verification_status,
      createdAt: created[0].created_at,
    });
  } catch (error) {
    return sendServerError(res, error);
  }
}
