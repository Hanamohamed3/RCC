import express from "express";
import {createPostController,getPostsController,getPostsByUserController,getPostController,updatePostController,deletePostController,} from "../controllers/postController.js";
import { validatePost, postIdValidator, userIdValidator } from "../validators/postValidators.js";
import { authenticate } from "../middlewares/authMiddleware.js";

const router = express.Router();

// CLIENT can create a post
router.post("/", authenticate, validatePost, createPostController);

// ALL users can view posts
router.get("/", getPostsController);
router.get("/:id", postIdValidator, getPostController);
router.get("/user/:userId", userIdValidator, getPostsByUserController);

// CLIENT can update/delete their own post
router.put("/:id", authenticate, postIdValidator, updatePostController);
router.delete("/:id", authenticate, postIdValidator, deletePostController);

export default router;
