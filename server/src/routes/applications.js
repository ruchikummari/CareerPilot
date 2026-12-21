import { Router } from "express";
import mongoose from "mongoose";
import Application from "../models/Application.js";
import { authenticate } from "../middleware.js";
import {
  validate,
  createApplication,
  updateApplication,
} from "../validation.js";
const router = Router();
router.use(authenticate);
router.get("/", async (req, res, next) => {
  try {
    const applications = await Application.find({ user: req.user.id })
      .sort({ createdAt: -1 })
      .lean();
    res.json({ applications });
  } catch (e) {
    next(e);
  }
});
router.post("/", validate(createApplication), async (req, res, next) => {
  try {
    const application = await Application.create({
      ...req.body,
      user: req.user.id,
    });
    res.status(201).json({ application });
  } catch (e) {
    next(e);
  }
});
router.patch("/:id", validate(updateApplication), async (req, res, next) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id))
      return res.status(400).json({ message: "Invalid application ID." });
    const application = await Application.findOneAndUpdate(
      { _id: req.params.id, user: req.user.id },
      { $set: req.body },
      { new: true, runValidators: true },
    );
    if (!application)
      return res.status(404).json({ message: "Application not found." });
    res.json({ application });
  } catch (e) {
    next(e);
  }
});
router.delete("/:id", async (req, res, next) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id))
      return res.status(400).json({ message: "Invalid application ID." });
    const application = await Application.findOneAndDelete({
      _id: req.params.id,
      user: req.user.id,
    });
    if (!application)
      return res.status(404).json({ message: "Application not found." });
    res.status(204).end();
  } catch (e) {
    next(e);
  }
});
export default router;
