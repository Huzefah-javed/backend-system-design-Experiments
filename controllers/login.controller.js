import { loginService } from "../services/loginService.js";
import { AppError } from "../utils/custom.error.js";
import { assignJWTCookie } from "../utils/security.cookie.js";
import { assignSessionCookie } from "../utils/sessional.cookie.js";

export async function userLogin(req, res) {
  const authCred = req.body;
  const response = await loginService(authCred.email, authCred.password);
  if (!response.success) return new AppError("Login authentication failed");
  const { _id, name, email, role } = response.data;
  const sessionId = response.sessionId
  assignJWTCookie({ id: _id, name, email, role }, res);
  assignSessionCookie({ id: _id, role, sessionId }, res);
  res.json({ status: 200, msg: "Login successfully done" });
}
