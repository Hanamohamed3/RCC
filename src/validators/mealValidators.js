import { body, param } from "express-validator";

export const validateMeal = [
  body("name").notEmpty().withMessage("Name is required"),
  body("calories").isInt({ min: 0 }).withMessage("Calories must be a positive integer"),
  body("price").isFloat({ min: 0 }).withMessage("Price must be a positive number"),
  body("restaurantId").notEmpty().isString().withMessage("Restaurant ID is required"),
  body("fat").optional().isFloat({ min: 0 }).withMessage("Fat must be a number"),
  body("protein").optional().isFloat({ min: 0 }).withMessage("Protein must be a number"),
  body("carbs").optional().isFloat({ min: 0 }).withMessage("Carbs must be a number"),
body("size").optional().isIn(["SMALL", "MEDIUM", "LARGE"]).withMessage("Invalid meal size"),
body("option").optional().isIn(["SINGLE", "DOUBLE"]).withMessage("Invalid meal option"),
body("type").optional().isIn(["BREAKFAST", "LUNCH", "DINNER", "SNACKS"]).withMessage("Invalid meal type"),

];


export const mealIdValidator = [
  param("id").isString().isLength({ min: 10 }).withMessage("Invalid Meal ID"),
];
