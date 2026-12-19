import mongoose from "mongoose";
import { Sessions } from "../models/login.sessions.js";
import User from "../models/user.models.js";

export const isUserStillLogin = async (token) => {
  const { id, sessionId } = token;
  const userId = new mongoose.Types.ObjectId(id);
  const [res1, res2] = await Promise.all([
    Sessions.findOne({ _id: sessionId, userId }).lean(),
    User.findById(userId).select("name email role").lean(),
  ]);
  if (!res1 || !res2) return { success: false };
  return { success: true, data: { ...res2, sessionId } };
};
