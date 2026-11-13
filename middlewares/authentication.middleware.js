import jwt from "jsonwebtoken";
import { isUserStillLogin } from "../utils/IsUserStillLogin.js";
import { AppError } from "../utils/custom.error.js";
import { assignJWTCookie } from "../utils/security.cookie.js";

export async function cookieVerification(req, res, next) {
  const jwtCookie = req.cookies.security_token || null;
  const sessionalCookie = req.cookies.sessional_token || null;

  if (jwtCookie && sessionalCookie) {
    const token = jwt.verify(jwtCookie, process.env.JWT_SECRET);
    req.user = token;
    return next();
  } else if (!jwtCookie && sessionalCookie) {
    console.log("goes down the ground");
    const token = jwt.verify(sessionalCookie, process.env.JWT_SECRET);
    console.log(token);
    const response = await isUserStillLogin(token);
    console.log(response);
    if (response.success) {
      const { id, name, email, role, sessionId } = response.data;
      assignJWTCookie({ id, name, email, role }, res);
      req.user = { id, name, email, role };
      return next();
    } else {
      throw new AppError("User Login session not found", 404);
    }
  } else {
    throw new AppError("Authentication required", 404);
  }
}
