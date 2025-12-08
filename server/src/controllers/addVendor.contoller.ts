import Vendor from "../../models/Vendor.model";

export const addVendor = async (req, res) => {
  try {
    const { name, email } = req.body;

    if (!name || !email)
      return res.status(400).json({ error: "Name and email required" });

    const vendor = await Vendor.create({ name, email });

    res.json({ success: true, vendor });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};