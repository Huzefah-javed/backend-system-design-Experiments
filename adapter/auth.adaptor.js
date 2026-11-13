import { Sessions } from "../models/login.sessions.js";
import User from "../models/user.models.js";

export const loginAdaptor = {
  createSession: async ({ role, _id }) =>
    await Sessions.create({ role, userId: _id }),
  Authenticate: async ({ email, password }) =>
    await User.findOne({ email, password }, "_id email role name"),
};
