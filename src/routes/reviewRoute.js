import express from "express";
import {createReviewController,getReviewsController,getReviewsByRestaurantController,getReviewController,updateReviewController,deleteReviewController,} from "../controllers/reviewController.js";
import { validateReview, reviewIdValidator, restaurantIdValidator } from "../validators/reviewValidators.js";
import { authenticate } from "../middlewares/authMiddleware.js";

const router = express.Router();

// CLIENT can create a review
router.post("/", authenticate, validateReview, createReviewController);

// ALL users can view reviews
router.get("/", getReviewsController);
router.get("/:id", reviewIdValidator, getReviewController);
router.get("/restaurant/:restaurantId", restaurantIdValidator, getReviewsByRestaurantController);

// CLIENT can update/delete their own review
router.put("/:id", authenticate, reviewIdValidator, updateReviewController);
router.delete("/:id", authenticate, reviewIdValidator, deleteReviewController);

export default router;
