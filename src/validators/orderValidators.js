import { body, param } from "express-validator";

export const validateOrder = [
  body("mealId").notEmpty().withMessage("Meal ID is required"),
  body("quantity").isInt({ min: 1 }).withMessage("Quantity must be at least 1"),
];

export const orderIdValidator = [
  param("id").isString().isLength({ min: 10 }).withMessage("Invalid Order ID"),
];
