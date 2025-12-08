import { Request, Response } from "express";
import { generateRFP } from "../services/ai.service";
import { Rfp } from "../../models/Rfp.model";

export const generateRFPController = async (req: Request, res: Response) => {
  try {
    const { text } = req.body;
    const data = await generateRFP(text);
    res.json(data);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
};

export const saveRfpController = async (req: Request, res: Response) => {
  try {
    const { input, rfp } = req.body;

    if (!input || !rfp) {
      return res.status(400).json({ success: false, error: "Missing fields" });
    }

    const saved = await Rfp.create({
      input_text: input,
      rfp_text: rfp.rfp_text,
      rfp_json: rfp.rfp_json,
    });

    res.json({ success: true, data: saved });
  } catch (err: any) {
    res.status(500).json({ success: false, error: err.message });
  }
};
