import { body } from "express-validator";

export const validateMealTag = [
  body("name")
    .notEmpty()
    .withMessage("Tag name is required"),

  body("mealId")
    .notEmpty()
    .withMessage("MealId is required")
];
