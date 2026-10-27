import { Router } from "express";
import { product } from "./products.routers.js";
import { order } from "./order.router.js";

export const mainRouter = Router();

mainRouter.use("/products", product);
mainRouter.use("/orders", order);
