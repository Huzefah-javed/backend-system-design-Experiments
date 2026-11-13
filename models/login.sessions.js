import mongoose from "mongoose";

const loginSessionsSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    required: true,
  },
  role: {
    type: String,
    enum: ["customer", "admin"],
    required: true,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

export const Sessions =
  mongoose.models.login_session ||
  mongoose.model("login_session", loginSessionsSchema);
