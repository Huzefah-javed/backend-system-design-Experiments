import { orderAdaptor } from "../../adapter/order.adaptor.js";
import { AppError } from "../../utils/custom.error.js";

export const createOrderService = async (user, orderData) => {
  const { items, shippingAddress } = orderData;

  if (!items || items.length === 0) {
    throw new AppError("Order must contain at least one product", 400);
  }

  if (!shippingAddress) {
    throw new AppError("Shipping address is required", 400);
  }

  const orderDetailing = {
    user: user.id,
    items,
    shippingAddress,
    totalAmount: items.reduce(
      (acm, prod) => (acm += prod.price * prod.quantity),
      0,
    ),
    status: "pending",
    paymentStatus: "pending",
  };

  const orderCreationOutbox = {
    userId: user.id,
    email: user.email,
    type: "both",
    notification: {
      title: "Order created",
      body: "Your order has been registered in our system. Confirm the order to proceeds",
    },
    email: {
      to: user.email,
      subject: "Order created",
      body: "Your order has been registered in our system. Confirm the order to proceeds",
    },
  };

  // console.log(orderCreationOutbox, orderDetailing);
  const order = await orderAdaptor.create(orderDetailing, orderCreationOutbox);

  return order;
  // return { success: true, message: "order created successfully" };
};
