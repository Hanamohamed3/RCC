import { body, param } from "express-validator";
import prisma from "../config/prisma.js";

export const validateRegister = [
  body("fullName").notEmpty().withMessage("Full name is required"),
  body("email").isEmail().withMessage("Valid email is required").custom(async (email) => {
      const existingUser = await prisma.user.findUnique({ where: { email } });
      if (existingUser) {
        throw new Error("Email is already in use");}
      return true;}),
  body("password")
    .isLength({ min: 6 })
    .withMessage("Password must be at least 6 characters"),
  body("role").optional().isIn(["ADMIN", "CLIENT"]).withMessage("Invalid role"),
  body("latitude")
    .optional()
    .isFloat({ min: -90, max: 90 })
    .withMessage("Latitude must be a valid number between -90 and 90"),
  
  body("longitude")
    .optional()
    .isFloat({ min: -180, max: 180 })
    .withMessage("Longitude must be a valid number between -180 and 180")
];

export const validateLogin = [
  body("email").isEmail().withMessage("Valid email is required"),
  body("password").isLength({ min: 6 }).withMessage("Password must be at least 6 characters"),
];

export const userIdValidator = [
  param("id").isString().withMessage("ID must be a string").isLength({ min: 10 }).withMessage("Invalid ID format"), // cuid length ~25 chars
];


export const validateForgotPassword = [body("email").isEmail().withMessage("Valid email is required"),];

export const validateResetPassword = [
  body("token").notEmpty().withMessage("Reset token is required"),
  body("newPassword").isLength({ min: 6 }).withMessage("Password must be at least 6 characters"),
];
