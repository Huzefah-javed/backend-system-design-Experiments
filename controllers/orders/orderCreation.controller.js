import { client } from "../../configs/redis.config.js";
import { createOrderService } from "../../services/orders/createOrder.service.js";

export const orderCreation = async (req, res) => {
  // const order = await createOrderService(req.user.id, req.body);
  console.log(req.user);
  await client.lPush(
    "EmailQueue",
    JSON.stringify({
      email: req.user.email,
      // items: order.items,
      // shippingAddress: order.shippingAddress,
      status: "orderCreation",
    }),
  );
  return res.status(201).json({
    success: true,
    message: "Order created successfully",
    // data: order,
  });
};
