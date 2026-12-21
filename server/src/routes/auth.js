import { Router } from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import rateLimit from "express-rate-limit";
import User from "../models/User.js";
import { COOKIE_NAME, authenticate } from "../middleware.js";
import { validate, register, login } from "../validation.js";
const router = Router();
const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 30,
  standardHeaders: "draft-7",
  legacyHeaders: false,
  message: { message: "Too many attempts. Please retry in 15 minutes." },
});
function setSession(res, user) {
  const token = jwt.sign({ sub: user.id }, process.env.JWT_SECRET, {
    algorithm: "HS256",
    expiresIn: "7d",
  });
  res.cookie(COOKIE_NAME, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    maxAge: 7 * 24 * 60 * 60 * 1000,
    path: "/",
  });
}
const publicUser = (user) => ({
  id: user.id,
  name: user.name,
  email: user.email,
});
router.post(
  "/register",
  authLimiter,
  validate(register),
  async (req, res, next) => {
    try {
      const { name, email, password } = req.body;
      const existing = await User.exists({ email });
      if (existing)
        return res
          .status(409)
          .json({ message: "An account with this email already exists." });
      const hash = await bcrypt.hash(password, 12);
      const user = await User.create({ name, email, password: hash });
      setSession(res, user);
      res.status(201).json({ user: publicUser(user) });
    } catch (e) {
      next(e);
    }
  },
);
router.post("/login", authLimiter, validate(login), async (req, res, next) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email }).select("+password");
    if (!user || !(await bcrypt.compare(password, user.password)))
      return res.status(401).json({ message: "Incorrect email or password." });
    setSession(res, user);
    res.json({ user: publicUser(user) });
  } catch (e) {
    next(e);
  }
});
router.get("/me", authenticate, (req, res) =>
  res.json({ user: publicUser(req.user) }),
);
router.post("/logout", (_req, res) => {
  res.clearCookie(COOKIE_NAME, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
  });
  res.json({ message: "Signed out successfully." });
});
export default router;
