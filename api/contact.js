import { cleanString, getSql, isValidEmail, readBody, sendMethodNotAllowed, sendServerError } from "./_db.js";

export default async function handler(req, res) {
  if (req.method !== "POST") return sendMethodNotAllowed(res);
  const body = readBody(req);
  if (cleanString(body.website, 200)) return res.status(200).json({ success: true, message: "Message received." });

  const name = cleanString(body.name, 120);
  const email = cleanString(body.email, 254).toLowerCase();
  const phone = cleanString(body.phone, 24);
  const subject = cleanString(body.subject, 180);
  const message = cleanString(body.message, 4000);
  if (!name || !isValidEmail(email) || !message) {
    return res.status(400).json({ success: false, message: "Please provide a valid name, email address and message." });
  }

  try {
    const sql = getSql();
    const recent = await sql`
      SELECT count(*)::int AS total FROM public.contact_messages
      WHERE lower(email) = ${email} AND created_at > now() - interval '1 hour'
    `;
    if ((recent[0]?.total || 0) >= 5) {
      return res.status(429).json({ success: false, message: "Too many messages were submitted from this email. Please try again later." });
    }
    await sql`
      INSERT INTO public.contact_messages (full_name, email, phone, subject, message)
      VALUES (${name}, ${email}, ${phone || null}, ${subject || null}, ${message})
    `;
    return res.status(201).json({ success: true, message: "Your message has been received. Our team will review it." });
  } catch (error) {
    return sendServerError(res, error);
  }
}
