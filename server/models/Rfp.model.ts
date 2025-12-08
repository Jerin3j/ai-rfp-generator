import mongoose from "../src/utils/db";

const RfpSchema = new mongoose.Schema(
  {
    input_text: { type: String, required: true },
    rfp_text: { type: String, required: true },
    rfp_json: { type: Object, required: true },
  },
  { timestamps: true }
);

export const Rfp = mongoose.model("Rfp", RfpSchema);
