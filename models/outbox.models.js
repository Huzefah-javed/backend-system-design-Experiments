import mongoose from "mongoose";

const notificationPayloadSchema = new mongoose.Schema(
  {
    title: { type: String, trim: true },
    body: { type: String, required: true },
    metadata: { type: mongoose.Schema.Types.Mixed },
  },
  { _id: false },
);

const emailPayloadSchema = new mongoose.Schema(
  {
    to: { type: String, trim: true, required: true },
    subject: { type: String, trim: true, required: true },
    body: { type: String, required: true },
  },
  { _id: false },
);

const outboxSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    type: {
      type: String,
      enum: ["notification", "email", "both"],
      required: true,
    },
    status: {
      type: String,
      enum: ["sent", "pending"],
      default: "pending",
      required: true,
    },
    notification: {
      type: notificationPayloadSchema,
    },
    email: {
      type: emailPayloadSchema,
    },
  },
  {
    timestamps: true,
    minimize: true,
  },
);

outboxSchema.index({ status: 1 });
outboxSchema.index({ type: 1 });
outboxSchema.index({ status: 1, type: 1, createdAt: 1 });

outboxSchema.pre("validate", function () {
  if (this.type === "notification") {
    this.set("email", undefined);
    if (!this.notification) {
      this.invalidate(
        "notification",
        'notification payload is required when type is "notification"',
      );
    }
  } else if (this.type === "email") {
    this.set("notification", undefined);
    if (!this.email) {
      this.invalidate(
        "email",
        'email payload is required when type is "email"',
      );
    }
  } else if (this.type === "both") {
    if (!this.notification) {
      this.invalidate(
        "notification",
        'notification payload is required when type is "both"',
      );
    }
    if (!this.email) {
      this.invalidate("email", 'email payload is required when type is "both"');
    }
  }
});

const Outbox = mongoose.model("Outbox", outboxSchema);
export default Outbox;
