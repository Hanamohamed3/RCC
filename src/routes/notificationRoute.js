import express from "express";
import {createNotificationController,getNotificationsController,getNotificationByIdController,deleteNotificationController,} from "../controllers/notificationController.js";
import {createNotificationValidator,notificationIdParamValidator,} from "../validators/notificationValidators.js";
import { authenticate } from "../middlewares/authMiddleware.js";

const router = express.Router();

// Create
router.post("/", authenticate, createNotificationValidator, createNotificationController);

// Get all (with optional ?userId= filter)
router.get("/", authenticate, getNotificationsController);

// Get one
router.get("/:id", authenticate, notificationIdParamValidator, getNotificationByIdController);

// Delete
router.delete("/:id", authenticate, notificationIdParamValidator, deleteNotificationController);

export default router;
