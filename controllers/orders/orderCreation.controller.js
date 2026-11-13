import { createOrderService } from "../../services/orders/createOrder.service.js";

export const orderCreation = async (req, res) => {
  // const order = await createOrderService(req.user.id, req.body);

  return res.status(201).json({
    success: true,
    message: "Order created successfully",
    // data: order,
  });
};
