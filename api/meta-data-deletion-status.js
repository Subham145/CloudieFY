import { createHash } from "node:crypto";
import { cleanString, getSql, sendServerError } from "./_db.js";

export default async function handler(req, res) {
  if (req.method !== "GET") {
    return res.status(405).setHeader("Allow", "GET").json({
      success: false,
      message: "Method not allowed.",
    });
  }

  const confirmationCode = cleanString(req.query?.confirmation_code, 200);
  if (confirmationCode.length < 32 || confirmationCode.length > 200) {
    return res.status(400).json({
      success: false,
      message: "A valid confirmation code is required.",
    });
  }

  try {
    const confirmationHash = createHash("sha256")
      .update(confirmationCode)
      .digest("hex");
    const sql = getSql();
    const rows = await sql`
      SELECT status, created_at, updated_at, completed_at
      FROM public.meta_data_deletion_callbacks
      WHERE confirmation_code_hash = ${confirmationHash}
      LIMIT 1
    `;

    if (!rows[0]) {
      return res.status(404).json({
        success: false,
        message: "No matching deletion confirmation was found.",
      });
    }

    return res.status(200).json({
      success: true,
      status: rows[0].status,
      createdAt: rows[0].created_at,
      updatedAt: rows[0].updated_at,
      completedAt: rows[0].completed_at,
    });
  } catch (error) {
    return sendServerError(res, error);
  }
}
