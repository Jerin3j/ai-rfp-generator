import { Request, Response } from "express";
import nodemailer from "nodemailer";
import { Rfp } from "../../models/Rfp.model";

// small helper to escape text for including inside HTML
function escapeHtml(str: string) {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

// Convert plain rfp_text into HTML similar to your React preview mapping
function renderRfpHtmlFromText(rfp_text: string, titleFallback = "Request for Proposal") {
  if (!rfp_text) return "";

  const lines = rfp_text.split(/\r?\n/);
  let html = `<div style="font-family: Arial, Helvetica, sans-serif; color: #222; line-height:1.5; padding:12px;">\n`;

  let inList = false;

  for (let rawLine of lines) {
    const line = rawLine.trim();
    if (!line) {
      // close any open list and add a paragraph break
      if (inList) {
        html += "</ul>\n";
        inList = false;
      }
      html += `<div style="height:8px;"></div>\n`;
      continue;
    }

    // Title line detection (your preview used "Request for Proposal:")
    if (line.toLowerCase().startsWith("request for proposal:") || line.toLowerCase().startsWith("rfp:")) {
      const escaped = escapeHtml(line);
      // big header
      html += `<h1 style="font-size:22px; margin:6px 0; color:#111;">${escaped}</h1>\n`;
      continue;
    }

    // Subheading detection: lines that end with ":" (e.g., "Introduction:")
    if (line.endsWith(":")) {
      if (inList) {
        html += "</ul>\n";
        inList = false;
      }
      const escaped = escapeHtml(line.replace(/:$/, ""));
      html += `<h3 style="font-size:16px; margin:12px 0 6px 0; color:#1f2937;">${escaped}</h3>\n`;
      continue;
    }

    // Bullet detection (stars or bullets)
    // Accept lines starting with "*" or "•" or "-" or "• "
    const bulletMatch = line.match(/^(\*|•|-)\s?(.*)/);
    if (bulletMatch) {
      const text = bulletMatch[2] ? bulletMatch[2] : "";
      if (!inList) {
        html += `<ul style="margin:6px 0 6px 20px; padding:0;">\n`;
        inList = true;
      }
      html += `<li style="margin:4px 0;">${escapeHtml(text)}</li>\n`;
      continue;
    }

    // default paragraph
    if (inList) {
      html += "</ul>\n";
      inList = false;
    }
    html += `<p style="margin:6px 0; color:#374151;">${escapeHtml(line)}</p>\n`;
  }

  if (inList) {
    html += "</ul>\n";
    inList = false;
  }

  // footer / signature
  html += `<div style="margin-top:18px; font-size:13px; color:#6b7280;">
    Regards,<br/>
    Procurement Team
  </div>\n`;

  html += `</div>`;
  return html;
}

export const sendRfpController = async (req: Request, res: Response) => {
  try {
    const { rfpId, vendors } = req.body;

    if (!rfpId || !vendors || !vendors.length) {
      return res
        .status(400)
        .json({ success: false, message: "RFP ID and vendors required" });
    }

    // Fetch RFP from DB
    const rfp = await Rfp.findById(rfpId);
    if (!rfp)
      return res.status(404).json({ success: false, message: "RFP not found" });

    // Build HTML body from rfp.rfp_text (use rfp.rfp_json if you prefer)
    const htmlBody = renderRfpHtmlFromText(rfp.rfp_text || rfp.input_text || "");

    // debug: log from address and HTML preview (remove in production if you want)
    console.log("SEND FROM:", process.env.SMTP_EMAIL);
    console.log("HTML PREVIEW (first 800 chars):", htmlBody.slice(0, 800));

    // Create transporter for SendGrid SMTP (apikey style)
    const transporter = nodemailer.createTransport({
      host: "smtp.sendgrid.net",
      port: Number(process.env.SMTP_PORT || 587),
      secure: process.env.SMTP_SECURE === "true", // set env to true if you use port 465
      auth: {
        user: "apikey",
        pass: process.env.SENDGRID_API_KEY,
      },
    });

    // Build mail options with HTML
    const mailOptions = {
      from: process.env.SMTP_EMAIL, // MUST be a verified sender in SendGrid
      to: vendors.join(","),
      subject: `RFP: ${ (rfp.input_text || "").slice(0, 80) }`.trim(),
      text: rfp.rfp_text || rfp.input_text || "", // plain-text fallback
      html: htmlBody,
    };

    // Send email
    const info = await transporter.sendMail(mailOptions);
    console.log("Send info:", info);

    return res.json({ success: true, message: "RFP sent successfully" });
  } catch (err: any) {
    // show the detailed error if available
    console.error("Send RFP error:", err?.response || err);
    return res
      .status(500)
      .json({ success: false, message: "Internal server error", error: err?.message });
  }
};
