import Order from "../models/order.models.js";

export const orderAdaptor = {
  create: async (orderData) => await Order.create(orderData),
};
