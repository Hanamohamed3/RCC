import { body, param } from "express-validator";

export const validateAd = [
  body("title").notEmpty().withMessage("Title is required"),
  body("description").notEmpty().withMessage("Description is required"),
  body("imageUrl").optional().isURL().withMessage("Image URL must be valid"),
  body("startDate").notEmpty().isISO8601().withMessage("Valid start date is required"),
  body("endDate").notEmpty().isISO8601().withMessage("Valid end date is required"),
  body("restaurantId").notEmpty().isString().withMessage("Restaurant ID is required"),
];

export const adIdValidator = [
  param("id")
    .isString()
    .isLength({ min: 10 })
    .withMessage("Invalid Ad ID"),
];
