import express from "express";
import {toggleLikeController,getLikesForPostController,getLikesByUserController} from "../controllers/likeController.js";
import { toggleLikeValidator, postIdValidator, userIdValidator } from "../validators/likeValidators.js";
import { authenticate } from "../middlewares/authMiddleware.js";

const router = express.Router();

// Toggle Like (CLIENT only)
router.post("/toggle", authenticate, toggleLikeValidator, toggleLikeController);

// Get all likes for a post
router.get("/post/:postId", postIdValidator, getLikesForPostController);



// Get all likes by a user
router.get("/user/:userId", userIdValidator, getLikesByUserController);

export default router;
