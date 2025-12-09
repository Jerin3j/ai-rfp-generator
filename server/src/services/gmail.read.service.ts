import { google } from "googleapis";

export async function fetchGmailBody(messageId: string) {
  try {
    console.log("Fetching Gmail message:", messageId);

    const oauth2Client = new google.auth.OAuth2(
      process.env.GMAIL_CLIENT_ID,
      process.env.GMAIL_CLIENT_SECRET,
      process.env.GMAIL_REDIRECT_URI
    );

    oauth2Client.setCredentials({
      refresh_token: process.env.GMAIL_REFRESH_TOKEN,
    });

    const gmail = google.gmail({ version: "v1", auth: oauth2Client });

    const message = await gmail.users.messages.get({
      userId: "me",
      id: messageId,
      format: "full",
    });

    console.log("Got message payload");

    const payload = message.data.payload;
    if (!payload) {
      console.log("No payload found");
      return "";
    }

    let bodyData = "";

    // --- CASE 1: Plain text part ---
    if (payload.parts) {
      for (const part of payload.parts) {
        if (part.mimeType === "text/plain" && part.body?.data) {
          bodyData = part.body.data;
          break;
        }
      }
    }

    // --- CASE 2: Fallback to HTML or simple email ---
    if (!bodyData && payload.body?.data) {
      bodyData = payload.body.data;
    }

    if (!bodyData) {
      console.log("No body data found");
      return "";
    }

    console.log("Decoding body");

    const decoded = Buffer.from(bodyData, "base64").toString("utf-8");
    const clean = decoded.replace(/<[^>]+>/g, "").trim();

    return clean || "";
  } catch (err) {
    console.error("🔥 Gmail fetch error:", err);
    throw err;
  }
}
