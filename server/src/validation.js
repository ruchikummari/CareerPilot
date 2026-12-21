import { z } from "zod";
import { STATUSES } from "./models/Application.js";
const trimmed = (max) => z.string().trim().max(max);
const date = z.union([z.null(), z.coerce.date()]);
const applicationFields = {
  company: trimmed(100).min(2),
  role: trimmed(120).min(2),
  status: z.enum(STATUSES),
  location: trimmed(100),
  jobUrl: z.union([
    z.literal(""),
    z
      .string()
      .trim()
      .url()
      .max(2000)
      .refine((s) => /^https?:\/\//i.test(s), "Only HTTP(S) URLs are allowed"),
  ]),
  salary: trimmed(80),
  notes: trimmed(2000),
  appliedDate: date,
  nextAction: trimmed(140),
  nextActionDate: date,
};
export const createApplication = z
  .object({
    ...applicationFields,
    status: applicationFields.status.default("Wishlist"),
    location: applicationFields.location.default(""),
    jobUrl: applicationFields.jobUrl.default(""),
    salary: applicationFields.salary.default(""),
    notes: applicationFields.notes.default(""),
    appliedDate: date.default(null),
    nextAction: applicationFields.nextAction.default(""),
    nextActionDate: date.default(null),
  })
  .strict();
export const updateApplication = z
  .object(applicationFields)
  .partial()
  .strict()
  .refine((x) => Object.keys(x).length > 0, "Provide at least one field");
export const register = z
  .object({
    name: trimmed(50).min(2),
    email: z.string().trim().toLowerCase().email().max(254),
    password: z.string().min(8).max(128),
  })
  .strict();
export const login = z
  .object({
    email: z.string().trim().toLowerCase().email(),
    password: z.string().min(1),
  })
  .strict();
export function validate(schema) {
  return (req, res, next) => {
    const parsed = schema.safeParse(req.body);
    if (!parsed.success)
      return res
        .status(400)
        .json({
          message: "Please check the provided fields.",
          errors: parsed.error.flatten().fieldErrors,
        });
    req.body = parsed.data;
    next();
  };
}
