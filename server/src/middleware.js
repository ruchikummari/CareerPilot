import jwt from "jsonwebtoken";
import User from "./models/User.js";
export const COOKIE_NAME = "careerpilot_token";
export async function authenticate(req, res, next) {
  try {
    const token = req.cookies?.[COOKIE_NAME];
    if (!token)
      return res.status(401).json({ message: "Please sign in to continue." });
    const payload = jwt.verify(token, process.env.JWT_SECRET, {
      algorithms: ["HS256"],
    });
    const user = await User.findById(payload.sub);
    if (!user)
      return res
        .status(401)
        .json({ message: "Session expired. Please sign in again." });
    req.user = user;
    next();
  } catch (error) {
    if (
      error.name === "JsonWebTokenError" ||
      error.name === "TokenExpiredError"
    )
      return res
        .status(401)
        .json({ message: "Session expired. Please sign in again." });
    next(error);
  }
}
export function errors(err, _req, res, _next) {
  if (err.code === 11000)
    return res
      .status(409)
      .json({ message: "An account with this email already exists." });
  if (err.name === "CastError")
    return res.status(400).json({ message: "Invalid identifier." });
  if (err.name === "ValidationError")
    return res
      .status(400)
      .json({ message: "Please check the provided fields." });
  if (process.env.NODE_ENV !== "test") console.error(err);
  return res
    .status(500)
    .json({ message: "Unexpected server error. Please try again." });
}
