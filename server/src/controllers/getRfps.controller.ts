import { Rfp } from "../../models/Rfp.model";

export const getRfps = async (req, res) => {
  try {
    const rfps = await Rfp.find().sort({ createdAt: -1 });
    res.json({ success: true, rfps });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};