import mongoose from "mongoose";

const EmailReplySchema = new mongoose.Schema(
  {
    messageId: { type: String, required: true, unique: true },

    from: { type: String, required: true },
    subject: { type: String },
    date: { type: String },

    rawBody: { type: String },      
    cleanBody: { type: String },    

    vendorName: { type: String },   
  },
  { timestamps: true }
);

export default mongoose.model("EmailReply", EmailReplySchema);
