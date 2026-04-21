import { body, param } from "express-validator";

export const toggleLikeValidator = [
  body().custom((value, { req }) => {
    if (!req.body.postId && !req.body.storyId) {
      throw new Error("Either postId or storyId is required");
    }
    return true;
  }),
];

export const postIdValidator = [
  param("postId").notEmpty().isString().withMessage("Invalid Post ID"),
];

export const userIdValidator = [
  param("userId").notEmpty().isString().withMessage("Invalid User ID"),
];
