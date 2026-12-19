import mongoose from "mongoose";
import Order from "../models/order.models.js";
import Outbox from "../models/outbox.models.js";

export const orderAdaptor = {
  create: async (orderData) => {
   const session = await mongoose.startSession();
   try {
    
     await session.withTransaction(async () => {
       await Order.create(orderData)
       await Outbox.create()
      })
      
    } catch (error) {
     
    }
  }
};
