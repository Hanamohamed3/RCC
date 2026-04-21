import { body, param } from "express-validator";

export const validateStory = [
  body("content").notEmpty().withMessage("Content is required"),
  body("imageUrl").optional().isURL().withMessage("Image must be a valid URL"),
  body("expiresAt").optional().isISO8601().toDate().withMessage("Invalid expiration date"),
];

export const storyIdValidator = [
  param("id").isString().isLength({ min: 10 }).withMessage("Invalid Story ID"),
];
