import mongoose from "mongoose";

const expenseSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    amount: { type: Number, required: true },
    description: { type: String },
    category: {
      type: String,
      enum: ["Office", "Travel", "Supplies", "Other"],
      default: "Other",
    },
    client: { type: mongoose.Schema.Types.ObjectId, ref: "Client" }, // optional
    vendor: { type: mongoose.Schema.Types.ObjectId, ref: "Client" }, // optional
    receiptUrl: { type: String }, // Cloudinary URL
    createdBy: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  },
  { timestamps: true }
);

export default mongoose.model("Expense", expenseSchema);
