import Outbox from "../models/outbox.models.js";

export const outboxAdaptor = {
  fetch: async () => {
    return await Outbox.find({ status: "pending" })
      .sort({ createdAt: 1 })
      .limit(20)
      .lean();
  },
  updateStatus: async (outboxIds) =>
    await Outbox.updateMany({ _id: { $in: outboxIds } }, { status: "sent" }),
};
