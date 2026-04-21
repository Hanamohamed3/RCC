import { body } from "express-validator";

export const validateCreateProfile = [
  body("username").notEmpty().withMessage("Username is required"),
body("latitude")
    .optional()
    .isFloat({ min: -90, max: 90 })
    .withMessage("Latitude must be a valid number between -90 and 90"),
  
  body("longitude")
    .optional()
    .isFloat({ min: -180, max: 180 })
    .withMessage("Longitude must be a valid number between -180 and 180"),
  body("bio").optional().isString().withMessage("Bio must be a string"),
];

export const validateUpdateProfile = [
  body("username").optional().isString().withMessage("Username must be a string"),
  body("location").optional().isString(),
  body("bio").optional().isString(),
];
