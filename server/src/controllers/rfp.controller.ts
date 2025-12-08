import { Request, Response } from "express";
import { generateRFP } from "../services/ai.service";

export const generateRFPController = async (req, res) => {
  try {
    const { text } = req.body;
    const data = await generateRFP(text);
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

