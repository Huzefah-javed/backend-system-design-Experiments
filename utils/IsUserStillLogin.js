import { Sessions } from "../models/login.sessions.js";
import User from "../models/user.models.js";

export const isUserStillLogin = async (token) => {
  const { userId, id } = token;

  const res = await Sessions.findById(id);
  if (!res) return { success: false };
  const data = User.findById(userId, "id, name, email, role");

  return { success: true, data };
};
