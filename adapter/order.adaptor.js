import mongoose from "mongoose";
import Order from "../models/order.models.js";
import Outbox from "../models/outbox.models.js";
import { AppError } from "../utils/custom.error.js";

export const orderAdaptor = {
  create: async (orderDetailing, orderCreationOutbox) => {
    try {
      await mongoose.connection.transaction(async (session) => {
        await Order.create([orderDetailing], { session });
        await Outbox.create([orderCreationOutbox], { session });
      });

      return {
        success: true,
        message: "Order created successfully",
        status: 201,
      };
    } catch (error) {
      console.log(error);
      throw new AppError("something went wrong while creating order", 500);
    }
  },
};
