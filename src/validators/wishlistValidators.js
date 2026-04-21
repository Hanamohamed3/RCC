import { body, param } from "express-validator";
import prisma from "../config/prisma.js";

export const validateAddToWishlist = [
  body("mealId")
    .notEmpty()
    .withMessage("Meal ID is required")
    .isString()
    .withMessage("Meal ID must be a string")
    .isLength({ min: 20, max: 30 })
    .withMessage("Invalid Meal ID format")
    .custom(async (mealId) => {
      const meal = await prisma.meal.findUnique({
        where: { id: mealId }
      });
      if (!meal) {
        throw new Error("Meal not found");
      }
      return true;
    })
];

export const wishlistIdValidator = [
  param("id")
    .isString()
    .withMessage("ID must be a string")
    .isLength({ min: 20, max: 30 })
    .withMessage("Invalid Wishlist ID format")
    .custom(async (id, { req }) => {
      const wishlistItem = await prisma.wishlist.findUnique({
        where: { id }
      });
      
      if (!wishlistItem) {
        throw new Error("Wishlist item not found");
      }
      
      // Check if the authenticated user owns this wishlist item
      if (wishlistItem.userId !== req.user.id) {
        throw new Error("Access denied");
      }
      
      return true;
    })
];

export const mealIdParamValidator = [
  param("mealId")
    .isString()
    .withMessage("Meal ID must be a string")
    .isLength({ min: 20, max: 30 })
    .withMessage("Invalid Meal ID format")
    .custom(async (mealId) => {
      const meal = await prisma.meal.findUnique({
        where: { id: mealId }
      });
      if (!meal) {
        throw new Error("Meal not found");
      }
      return true;
    })
];