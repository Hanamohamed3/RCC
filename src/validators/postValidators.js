import { body, param } from "express-validator";

export const validatePost = [body("content").notEmpty().withMessage("Content is required"),];
export const postIdValidator = [param("id").isString().isLength({ min: 10 }).withMessage("Invalid Post ID"),];
export const userIdValidator = [param("userId").isString().isLength({ min: 10 }).withMessage("Invalid User ID"),];
