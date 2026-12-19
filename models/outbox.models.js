import mongoose from "mongoose";

const outboxSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },
    type: {
      type: String,
      enum: ["notification", "email"],
      required: true,
    },
    email: {
      type: String,
      default: null,
      trim: true,
    },
    subject: {
      type: String,
      default: null,
      trim: true,
    },
    body: {
      type: String,
      required: true,
    },
    status: {
      type: String,
      enum: ["sent", "pending"],
      default: "pending",
      required: true,
    },
  },
  {
    timestamps: true,
  },
);

outboxSchema.index({ status: 1 });
outboxSchema.index({ userId: 1 });
outboxSchema.index({ type: 1 });

outboxSchema.index({ status: 1, type: 1, createdAt: 1 });

const Outbox = mongoose.model("Outbox", outboxSchema);
export default Outbox;
