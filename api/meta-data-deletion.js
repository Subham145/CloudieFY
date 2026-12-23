import { createHash, createHmac, randomBytes, timingSafeEqual } from "node:crypto";
import { getSql, readBody, sendServerError } from "./_db.js";

function decodeBase64Url(value) {
  return Buffer.from(value.replace(/-/g, "+").replace(/_/g, "/"), "base64");
}

function verifySignedRequest(signedRequest, appSecret) {
  if (typeof signedRequest !== "string" || signedRequest.length > 12000) return null;
  const parts = signedRequest.split(".");
  if (parts.length !== 2) return null;

  const suppliedSignature = decodeBase64Url(parts[0]);
  const payloadBuffer = decodeBase64Url(parts[1]);
  const expectedSignature = createHmac("sha256", appSecret).update(payloadBuffer).digest();

  if (
    suppliedSignature.length !== expectedSignature.length ||
    !timingSafeEqual(suppliedSignature, expectedSignature)
  ) return null;

  try {
    const payload = JSON.parse(payloadBuffer.toString("utf8"));
    if (payload.algorithm !== "HMAC-SHA256" || !payload.user_id) return null;
    return payload;
  } catch {
    return null;
  }
}

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).setHeader("Allow", "POST").json({
      success: false,
      message: "Method not allowed.",
    });
  }

  const appSecret = process.env.META_APP_SECRET;
  if (!appSecret) {
    return res.status(503).json({
      success: false,
      message: "The Meta data-deletion callback is not configured yet.",
    });
  }

  const body = readBody(req);
  const payload = verifySignedRequest(body.signed_request, appSecret);
  if (!payload) {
    return res.status(400).json({
      success: false,
      message: "Invalid signed request.",
    });
  }

  try {
    const confirmationCode = randomBytes(32).toString("base64url");
    const confirmationHash = createHash("sha256").update(confirmationCode).digest("hex");
    const metaUserHash = createHash("sha256")
      .update(String(payload.user_id))
      .digest("hex");

    const sql = getSql();
    await sql`
      INSERT INTO public.meta_data_deletion_callbacks
        (confirmation_code_hash, meta_user_id_hash)
      VALUES
        (${confirmationHash}, ${metaUserHash})
    `;

    const statusUrl =
      "https://cloudiefy.com/data-deletion?confirmation_code=" +
      encodeURIComponent(confirmationCode);

    return res.status(200).json({
      url: statusUrl,
      confirmation_code: confirmationCode,
    });
  } catch (error) {
    return sendServerError(res, error);
  }
}
