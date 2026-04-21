import { body, param } from "express-validator";

export const validateTrendyMeal = [
  body("name").notEmpty().withMessage("Name is required"),
  body("description").notEmpty().withMessage("Description is required"),
  body("price").isFloat({ min: 0 }).withMessage("Price must be a positive number"),
  body("restaurantId").notEmpty().withMessage("Restaurant ID is required"),
  body("imageUrl").optional().isURL().withMessage("Image must be a valid URL"),
];

export const trendyMealIdValidator = [
  param("id").isString().isLength({ min: 10 }).withMessage("Invalid Trendy Meal ID"),
];
