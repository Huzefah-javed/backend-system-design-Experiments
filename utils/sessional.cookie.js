import jwt from "jsonwebtoken";

export function assignSessionCookie({ id,userId, role }, res) {
  const sessionalJwt = jwt.sign({ id, userId, role }, process.env.JWT_SECRET);
  res.cookie("sessional_token", sessionalJwt, {
    httpOnly: true,
    maxAge: 30 * 24 * 60 * 60 * 1000,
  });
}
