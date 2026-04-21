import { validationResult } from "express-validator";
import {createReview,getAllReviews,getReviewsByRestaurant,getReviewById,updateReview,deleteReview,} from "../services/reviewService.js";
import { formatResponse } from "../utils/response.js";

export const createReviewController = async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) return formatResponse(res, 400, "Validation error", errors.array());

    const { restaurantId, rating, comment } = req.body;
    const userId = req.user.id;

    const review = await createReview({ userId, restaurantId, rating, comment });
    return formatResponse(res, 201, "Review created", review);
  } catch (error) {
    return formatResponse(res, 500, error.message);
  }
};

export const getReviewsController = async (req, res) => {
  try {
    const reviews = await getAllReviews();
    return formatResponse(res, 200, "Reviews retrieved", reviews);
  } catch (error) {
    return formatResponse(res, 500, error.message);
  }
};

export const getReviewsByRestaurantController = async (req, res) => {
  try {
    const reviews = await getReviewsByRestaurant(req.params.restaurantId);
    return formatResponse(res, 200, "Restaurant reviews retrieved", reviews);
  } catch (error) {
    return formatResponse(res, 500, error.message);
  }
};

export const getReviewController = async (req, res) => {
  try {
    const review = await getReviewById(req.params.id);
    if (!review) return formatResponse(res, 404, "Review not found");
    return formatResponse(res, 200, "Review retrieved", review);
  } catch (error) {
    return formatResponse(res, 500, error.message);
  }
};

export const updateReviewController = async (req, res) => {
  try {
    const updated = await updateReview(req.params.id, req.user.id, req.body);
    return formatResponse(res, 200, "Review updated", updated);
  } catch (error) {
    return formatResponse(res, 500, error.message);
  }
};

export const deleteReviewController = async (req, res) => {
  try {
    await deleteReview(req.params.id, req.user.id);
    return formatResponse(res, 200, "Review deleted");
  } catch (error) {
    return formatResponse(res, 500, error.message);
  }
};
