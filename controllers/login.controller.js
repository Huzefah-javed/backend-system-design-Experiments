import { loginService } from "../services/loginService.js";
import { AppError } from "../utils/custom.error.js";

export async function userLogin(req, res) {
  const authCred = req.body;
  const response = await loginService(authCred.email, authCred.password);
  if (!response.success) return new AppError("Login authentication failed");
  const { _id, name, email, role } = response.data;
  assignJWTCookie({ id: _id, name, email, role }, res);
  assignSessionCookie({ id: _id, role }, res);
  res.json({ status: 200, msg: "Login successfully done" });
}
