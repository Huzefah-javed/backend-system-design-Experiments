import { client } from "../../configs/redis.config.js";
import { createOrderService } from "../../services/orders/createOrder.service.js";

export const orderCreation = async (req, res) => {
  const order = await createOrderService(req.user, req.body);
  // await client.lPush(
  //   "EmailQueue",
  //   JSON.stringify({
  //     email: req.user.email,
  //     // items: order.items,
  //     // shippingAddress: order.shippingAddress,
  //     status: "orderCreation",
  //   }),
  // );
  return res.status(201).json(order);
};
