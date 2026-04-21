import { body, param } from "express-validator";

export const validateReview = [
  body("restaurantId").notEmpty().withMessage("Restaurant ID is required"),
  body("rating").isInt({ min: 1, max: 5 }).withMessage("Rating must be between 1 and 5"),
  body("comment").optional().isString(),
];

export const reviewIdValidator = [
  param("id").isString().isLength({ min: 10 }).withMessage("Invalid Review ID"),
];

export const restaurantIdValidator = [
  param("restaurantId").isString().isLength({ min: 10 }).withMessage("Invalid Restaurant ID"),
];
