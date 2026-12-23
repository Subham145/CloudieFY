import { neon } from "@neondatabase/serverless";

export const getSql = () => {
  const connectionString = process.env.CLOUDIEFY_COMPLIANCE_DATABASE_URL || process.env.DATABASE_URL;
  if (!connectionString) {
    const error = new Error("Compliance database is not configured.");
    error.code = "DATABASE_NOT_CONFIGURED";
    throw error;
  }
  return neon(connectionString);
};

export const readBody = (req) => {
  if (req.body && typeof req.body === "object") return req.body;
  if (typeof req.body === "string") {
    try { return JSON.parse(req.body); } catch {
      try {
        return Object.fromEntries(new URLSearchParams(req.body));
      } catch {
        return {};
      }
    }
  }
  return {};
};

export const cleanString = (value, maxLength) =>
  typeof value === "string" ? value.trim().slice(0, maxLength) : "";

export const isValidEmail = (value) =>
  typeof value === "string" && value.length <= 254 &&
  /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);

export const sendMethodNotAllowed = (res) =>
  res.status(405).setHeader("Allow", "POST").json({ success: false, message: "Method not allowed." });

export const sendServerError = (res, error) => {
  if (error?.code === "DATABASE_NOT_CONFIGURED") {
    return res.status(503).json({ success: false, message: "This form is temporarily unavailable. Please contact info@cloudiefy.com." });
  }
  console.error("Compliance API request failed:", error?.message || "Unknown error");
  return res.status(500).json({ success: false, message: "We could not process your request right now. Please try again later." });
};
