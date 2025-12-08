import Vendor from "../../models/Vendor.model";

export const deleteVendor = async (req, res) => {
  try {
    const { id } = req.params;

    const vendors = await Vendor.findByIdAndDelete({ _id: id });
    res.json({ success: true, message: "Vendor deleted" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
