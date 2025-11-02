import mongoose from "mongoose";

const invoiceSchema = new mongoose.Schema(
  {
    invoiceNumber: { type: String, required: true, unique: true },
    client: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Client",
      required: true,
    },
    vendor: { type: mongoose.Schema.Types.ObjectId, ref: "Client" }, // optional
    amount: { type: Number, required: true },
    status: {
      type: String,
      enum: ["Draft", "Sent", "Paid", "Overdue"],
      default: "Draft",
    },
    dueDate: { type: Date, required: true },
    issuedDate: { type: Date, default: Date.now },
    pdfUrl: { type: String }, // Invoice PDF uploaded to Cloudinary
    receiptUrl: { type: String }, // Receipt uploaded to Cloudinary
    createdBy: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  },
  { timestamps: true }
);

export default mongoose.model("Invoice", invoiceSchema);
