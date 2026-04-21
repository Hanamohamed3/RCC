import { body, param } from "express-validator";

export const validateRestaurant = [
  body("name")
    .notEmpty()
    .withMessage("Name is required")
    .isLength({ min: 2, max: 100 })
    .withMessage("Name must be between 2 and 100 characters")
    .trim()
    .escape(),
  
  body("type")
    .optional()
    .isIn(["LUXURY", "FAST_FOOD", "COFFEE_SHOP"])
    .withMessage("Type must be LUXURY, FAST_FOOD, or COFFEE_SHOP"),
  
  body("latitude")
    .optional()
    .isFloat({ min: -90, max: 90 })
    .withMessage("Latitude must be a valid number between -90 and 90"),
  
  body("longitude")
    .optional()
    .isFloat({ min: -180, max: 180 })
    .withMessage("Longitude must be a valid number between -180 and 180"),
  
  body("distance")
    .optional()
    .isFloat({ min: 0 })
    .withMessage("Distance must be a positive number"),
  
  body("rating")
    .optional()
    .isFloat({ min: 0, max: 5 })
    .withMessage("Rating must be between 0 and 5"),
  
  body("imageUrl")
    .optional()
    .isURL()
    .withMessage("Image URL must be a valid URL"),
  
  body("coverImageUrl")
    .optional()
    .isURL()
    .withMessage("Cover image URL must be a valid URL"),
];

export const restaurantIdValidator = [
  param("id")
    .isString()
    .withMessage("ID must be a string")
    .isLength({ min: 20, max: 30 })
    .withMessage("Invalid Restaurant ID format"),
];