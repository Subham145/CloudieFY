import express from "express";
import nodemailer from "nodemailer";
import cors from "cors";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// In-memory store for request IDs (idempotency) and rate limiting
const processedRequests = new Map(); // { requestId: timestamp }
const ipRequestCount = new Map(); // { ip: [timestamp1, timestamp2, ...] }
const REQUEST_TIMEOUT = 5 * 60 * 1000; // 5 minutes
const RATE_LIMIT_WINDOW = 60 * 60 * 1000; // 1 hour
const MAX_REQUESTS_PER_HOUR = 10;

// Clean up old requests periodically
setInterval(() => {
  const now = Date.now();
  
  // Clean old processed requests
  for (const [id, timestamp] of processedRequests.entries()) {
    if (now - timestamp > REQUEST_TIMEOUT) {
      processedRequests.delete(id);
    }
  }
  
  // Clean old IP request history
  for (const [ip, timestamps] of ipRequestCount.entries()) {
    const recentRequests = timestamps.filter(t => now - t < RATE_LIMIT_WINDOW);
    if (recentRequests.length === 0) {
      ipRequestCount.delete(ip);
    } else {
      ipRequestCount.set(ip, recentRequests);
    }
  }
}, 60000); // Clean every minute

// Configure email transporter
const transporter = nodemailer.createTransport({
  host: process.env.EMAIL_HOST,
  port: process.env.EMAIL_PORT,
  secure: true,
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASSWORD,
  },
});

// Verify email configuration
transporter.verify((err) => {
  if (err) {
    console.error("❌ Email configuration error:", err.message);
  } else {
    console.log("✅ Email server verified and ready");
  }
});

// Contact form endpoint with idempotency and rate limiting
app.post("/api/contact", async (req, res) => {
  try {
    const requestId = req.headers['x-request-id'];
    const clientIp = req.ip || req.connection.remoteAddress;
    const { name, email, phone, subject, message } = req.body;

    // Validate required fields
    if (!name || !email || !message) {
      return res.status(400).json({
        success: false,
        message: "Please provide name, email, and message",
      });
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return res.status(400).json({
        success: false,
        message: "Please provide a valid email address",
      });
    }

    // Check for duplicate request (idempotency)
    if (requestId && processedRequests.has(requestId)) {
      console.log("⚠️  Duplicate request detected - returning cached response:", requestId);
      return res.json({
        success: true,
        message: "Message sent successfully",
        cached: true,
      });
    }

    // Rate limiting: check IP
    const now = Date.now();
    const ipRequests = ipRequestCount.get(clientIp) || [];
    const recentRequests = ipRequests.filter(t => now - t < RATE_LIMIT_WINDOW);
    
    if (recentRequests.length >= MAX_REQUESTS_PER_HOUR) {
      console.warn(`⛔ Rate limit exceeded for IP: ${clientIp}`);
      return res.status(429).json({
        success: false,
        message: "Too many requests. Please try again later.",
      });
    }

    // Mark request as processed
    if (requestId) {
      processedRequests.set(requestId, now);
    }
    
    // Update IP request count
    recentRequests.push(now);
    ipRequestCount.set(clientIp, recentRequests);
    


    /* ================= ADMIN INQUIRY MAIL ================= */

await transporter.sendMail({

  from: process.env.EMAIL_USER,

  to: "cloudiefyy@gmail.com",

  subject: `🚀 New Inquiry - ${subject}`,

  html: `
    <div style="font-family: Arial; padding: 20px;">

      <h2>New Contact Inquiry</h2>

      <p><strong>Name:</strong> ${name}</p>

      <p><strong>Email:</strong> ${email}</p>

      <p><strong>Phone:</strong> ${phone}</p>

      <p><strong>Subject:</strong> ${subject}</p>

      <p><strong>Message:</strong></p>

      <p>${message}</p>

    </div>
  `,
});
    // Send email to admin
    await transporter.sendMail({
      from: `"Cloudiefy Contact Form" <${process.env.EMAIL_USER}>`,
      to: process.env.RECIPIENT_EMAIL,
      replyTo: email,
      subject: subject || "New Contact Form Submission",
      html: `
        <div style="font-family: Arial, sans-serif; color: #333;">
          <h2>New Contact Form Message</h2>
          <p><strong>Name:</strong> ${name}</p>
          <p><strong>Email:</strong> ${email}</p>
          <p><strong>Subject:</strong> ${subject || "N/A"}</p>
          <p><strong>Message:</strong></p>
          <p>${message.replace(/\n/g, "<br>")}</p>
          <hr>
          <p style="font-size: 12px; color: #666;">Request ID: ${requestId || "N/A"}</p>
        </div>
      `,
    });

    // Send confirmation email to user
    await transporter.sendMail({
      from: `"Cloudiefy Team" <${process.env.EMAIL_USER}>`,
      to: email,
      subject: "We received your message - Cloudiefy",
      html: `
        <div style="font-family: Arial, sans-serif; color: #333;">
          <p>Hi ${name},</p>
          <p>Thank you for reaching out to Cloudiefy! We have received your message and will get back to you as soon as possible, typically within 24 hours.</p>
          <p>If you have any urgent matters, please feel free to call us directly.</p>
          <p>Best regards,<br><strong>Cloudiefy Team</strong></p>
        </div>
      `,
    });

    console.log(`✅ Email sent successfully for: ${email} (ID: ${requestId})`);

    res.json({
      success: true,
      message: "Message sent successfully! We'll be in touch soon.",
    });
  } catch (error) {
    console.error("❌ Error processing contact form:", error.message);
    res.status(500).json({
      success: false,
      message: "Failed to send message. Please try again later.",
      error: process.env.NODE_ENV === "development" ? error.message : undefined,
    });
  }
});

// Health check endpoint
app.get("/health", (req, res) => {
  res.json({ status: "ok", timestamp: new Date().toISOString() });
});

// Start server
app.listen(PORT, () => {
  console.log(`\n🚀 CloudieFY Backend Server`);
  console.log(`📍 Running on: http://localhost:${PORT}`);
  console.log(`📧 Contact emails sent to: ${process.env.RECIPIENT_EMAIL}`);
  console.log(`⏰ Rate limit: ${MAX_REQUESTS_PER_HOUR} requests per hour per IP`);
  console.log(`\n✨ Server ready to receive contact form submissions\n`);
});
