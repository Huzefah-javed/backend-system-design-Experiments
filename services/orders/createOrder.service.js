import { orderAdaptor } from "../../adapter/order.adaptor.js";
import { AppError } from "../../utils/custom.error.js";

export const createOrderService = async (userId, orderData) => {
  const { items, shippingAddress } = orderData;

  if (!items || items.length === 0) {
    throw new AppError("Order must contain at least one product", 400);
  }

  if (!shippingAddress) {
    throw new AppError("Shipping address is required", 400);
  }

  const order = await orderAdaptor.create({
    user: userId,
    items,
    shippingAddress,
    totalAmount: 0,
    status: "pending",
    paymentStatus: "pending",
  },
  {
    
  }
);
  
  return order;
};
