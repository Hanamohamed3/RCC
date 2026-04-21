import { body, param } from "express-validator";

export const createNotificationValidator = [
  body("message").notEmpty().withMessage("Message is required"),
  body("userId").notEmpty().withMessage("UserId is required"),
];

export const notificationIdParamValidator = [param("id").notEmpty().withMessage("Notification ID is required"),];
