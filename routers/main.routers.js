import { Router } from "express";
import { product } from "./products.routers.js";
import { order } from "./order.router.js";
import { cookieVerification } from "../middlewares/authentication.middleware.js";
import { userLogin } from "../controllers/login.controller.js";

export const mainRouter = Router();

mainRouter.use("/products", product);
mainRouter.use("/orders", cookieVerification, order);
mainRouter.use("/login", userLogin);
