import express from "express";
import {createStoryController,getStoriesController,getStoryController,updateStoryController,deleteStoryController, getStoriesByUserController, getFriendsStoriesController, uploadStoryImage,} from "../controllers/storyController.js";
import { storyIdValidator } from "../validators/storyValidators.js";
import { authenticate, authMiddleware, authorizeRole } from "../middlewares/authMiddleware.js";

const router = express.Router();


router.post("/", authMiddleware,uploadStoryImage, createStoryController);
router.get("/", authenticate, getStoriesController);
router.get("/:id", authenticate, storyIdValidator, getStoryController);
router.put("/:id", authenticate, authorizeRole("CLIENT"), storyIdValidator, updateStoryController);
router.delete("/:id", authenticate, authorizeRole("CLIENT"), storyIdValidator, deleteStoryController);
router.get("/user/:userId", authenticate, getStoriesByUserController);
router.get("/friends", authenticate, getFriendsStoriesController);
export default router;
