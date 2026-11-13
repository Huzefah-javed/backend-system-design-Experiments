import { Router } from "express";
import { orderCreation } from "../controllers/orders/orderCreation.controller.js";

export const order = Router();

order.post("/create", orderCreation);
// order.get("/order-confirm", );d
