import fs from "fs";
import path from "path";
import { google } from "googleapis";

const ROOT = path.resolve(__dirname, "../..");

const TOKEN_PATH = path.join(ROOT, "gmail/token.json");
const CREDENTIALS_PATH = path.join(ROOT, "gmail/credentials.json");

// Load OAuth Client
async function loadClient() {
  const credentials = JSON.parse(fs.readFileSync(CREDENTIALS_PATH, "utf8"));
  const { client_id, client_secret, redirect_uris } =
    credentials.installed || credentials.web;

  const oAuth2Client = new google.auth.OAuth2(
    client_id,
    client_secret,
    redirect_uris[0]
  );

  if (!fs.existsSync(TOKEN_PATH)) {
    throw new Error("token.json not found. Run auth script first.");
  }

  const token = JSON.parse(fs.readFileSync(TOKEN_PATH, "utf8"));
  oAuth2Client.setCredentials(token);

  return oAuth2Client;
}

/**
 * Decode Gmail Base64 URL Safe
 */
function decodeBase64(data: string = "") {
  try {
    return Buffer.from(data.replace(/-/g, "+").replace(/_/g, "/"), "base64").toString("utf8");
  } catch (e) {
    return "";
  }
}

/**
 * Fetch ONLY email body using messageId
 */
export async function fetchGmailBody(messageId: string) {
  const auth = await loadClient();
  const gmail = google.gmail({ version: "v1", auth });

  const msg = await gmail.users.messages.get({
    userId: "me",
    id: messageId,
    format: "full",
  });

  const payload = msg.data.payload;
  if (!payload) return "";

  // If multipart
  if (payload.parts) {
    const textPart = payload.parts.find((p) => p.mimeType === "text/plain");
    if (textPart?.body?.data) return decodeBase64(textPart.body.data);
  }

  // If single part
  if (payload.body?.data) return decodeBase64(payload.body.data);

  return "";
}

/**
 * Fetch metadata + body using messageId
 */
export async function fetchGmailMetadata(messageId: string) {
  const auth = await loadClient();
  const gmail = google.gmail({ version: "v1", auth });

  const msg = await gmail.users.messages.get({
    userId: "me",
    id: messageId,
    format: "full",
  });

  const payload = msg.data.payload;
  let body = "";

  if (payload?.parts) {
    const part = payload.parts.find((p) => p.mimeType === "text/plain");
    if (part?.body?.data) {
      body = decodeBase64(part.body.data);
    }
  } else if (payload?.body?.data) {
    body = decodeBase64(payload.body.data);
  }

  const headers: any = {};
  payload?.headers?.forEach((h) => {
    headers[h.name.toLowerCase()] = h.value;
  });

  return {
    id: messageId,
    from: headers["from"] || "",
    subject: headers["subject"] || "",
    date: headers["date"] || "",
    body: body || "",
  };
}
