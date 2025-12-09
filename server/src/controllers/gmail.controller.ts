import { Request, Response } from "express";
import { fetchGmailBody, fetchGmailMetadata } from "../services/gmailRead.services";
import { generateReplayEmail } from "../services/ai.service";
import EmailReply from "../../models/EmailReplay";

export async function fetchVendorReplies(req: Request, res: Response) {
  try {
    const { messageId } = req.body;

    if (!messageId) {
      return res.status(400).json({
        success: false,
        message: "messageId is required",
      });
    }

    // Check if already processed (avoid AI call)
    const exists = await EmailReply.findOne({ messageId });
    if (exists) {
      return res.json({
        success: true,
        message: {
          id: messageId,
          from: exists.from,
          subject: exists.subject,
          date: exists.date,
          body: exists.rawBody,
          cleanBody: exists.cleanBody,
        },
      });
    }

    // Fetch only ONE email body + metadata
    const { body, from, subject, date } = await fetchGmailMetadata(messageId);

    // Run AI ONLY on this single email
    const extracted:any = await generateReplayEmail(body);

    // Save to DB
    const saved = await EmailReply.create({
      messageId,
      from: extracted.from || from,
      subject: subject,
      date: extracted.date || date,
      rawBody: body,
      cleanBody: extracted.clean_body,
      vendorName: (extracted.from || from)?.split("<")[0]?.trim(),
    });

    return res.json({
      success: true,
      message: {
        id: messageId,
        from: saved.from,
        subject: saved.subject,
        date: saved.date,
        body: saved.rawBody,
        cleanBody: saved.cleanBody,
      },
    });
  } catch (err: any) {
    console.error("Error fetching replies: ", err);
    return res.status(500).json({
      success: false,
      message: err.message,
    });
  }
}
