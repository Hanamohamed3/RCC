import { validationResult } from "express-validator";
import {
  addToWishlist,
  getUserWishlist,
  getWishlistById,
  removeFromWishlist,
  clearUserWishlist,
  checkIfInWishlist
} from "../services/wishlistService.js";
import { formatResponse } from "../utils/response.js";

export const addToWishlistController = async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return formatResponse(res, 400, "Validation Error", errors.array());
    }

    const { mealId } = req.body;
    const userId = req.user.id; // Assuming user is authenticated and user id is in req.user

    const wishlistItem = await addToWishlist({ userId, mealId });
    return formatResponse(res, 201, "Meal added to wishlist successfully", wishlistItem);
  } catch (error) {
    if (error.message === "Meal is already in wishlist") {
      return formatResponse(res, 409, error.message);
    }
    if (error.message === "User not found" || error.message === "Meal not found") {
      return formatResponse(res, 404, error.message);
    }
    return formatResponse(res, 500, error.message);
  }
};

export const getWishlistController = async (req, res) => {
  try {
    const userId = req.user.id; // Assuming user is authenticated and user id is in req.user
    
    const wishlist = await getUserWishlist(userId);
    return formatResponse(res, 200, "Wishlist retrieved successfully", wishlist);
  } catch (error) {
    if (error.message === "User not found") {
      return formatResponse(res, 404, error.message);
    }
    return formatResponse(res, 500, error.message);
  }
};

export const getWishlistItemController = async (req, res) => {
  try {
    const { id } = req.params;
    const wishlistItem = await getWishlistById(id);
    
    if (!wishlistItem) {
      return formatResponse(res, 404, "Wishlist item not found");
    }
    
    // Check if the authenticated user owns this wishlist item
    if (wishlistItem.userId !== req.user.id) {
      return formatResponse(res, 403, "Access denied");
    }
    
    return formatResponse(res, 200, "Wishlist item retrieved successfully", wishlistItem);
  } catch (error) {
    return formatResponse(res, 500, error.message);
  }
};

export const removeFromWishlistController = async (req, res) => {
  try {
    const { id } = req.params;
    
    // First get the wishlist item to check ownership
    const wishlistItem = await getWishlistById(id);
    
    if (!wishlistItem) {
      return formatResponse(res, 404, "Wishlist item not found");
    }
    
    // Check if the authenticated user owns this wishlist item
    if (wishlistItem.userId !== req.user.id) {
      return formatResponse(res, 403, "Access denied");
    }
    
    await removeFromWishlist(id);
    return formatResponse(res, 200, "Item removed from wishlist successfully");
  } catch (error) {
    if (error.code === "P2025") {
      return formatResponse(res, 404, "Wishlist item not found");
    }
    return formatResponse(res, 500, error.message);
  }
};

export const clearWishlistController = async (req, res) => {
  try {
    const userId = req.user.id; // Assuming user is authenticated and user id is in req.user
    
    const result = await clearUserWishlist(userId);
    return formatResponse(res, 200, "Wishlist cleared successfully", {
      count: result.count
    });
  } catch (error) {
    if (error.message === "User not found") {
      return formatResponse(res, 404, error.message);
    }
    return formatResponse(res, 500, error.message);
  }
};

export const checkWishlistStatusController = async (req, res) => {
  try {
    const { mealId } = req.params;
    const userId = req.user.id; // Assuming user is authenticated and user id is in req.user
    
    const isInWishlist = await checkIfInWishlist(userId, mealId);
    
    return formatResponse(res, 200, "Wishlist status checked successfully", {
      isInWishlist: !!isInWishlist,
      wishlistItem: isInWishlist
    });
  } catch (error) {
    return formatResponse(res, 500, error.message);
  }
};