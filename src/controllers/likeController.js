import { validationResult } from "express-validator";
import { toggleLike, getLikesForPost, getLikesByUser } from "../services/likeService.js";
import { formatResponse } from "../utils/response.js";

// TOGGLE Like
export const toggleLikeController = async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) return formatResponse(res, 400, "Validation error", errors.array());

    const userId = req.user.id;
    const { postId,storyId } = req.body;

    const result = await toggleLike({ userId, postId,storyId });
    return formatResponse(res, 200, result.message || "Liked", result);
  } catch (error) {
    return formatResponse(res, 500, error.message);
  }
};

export const getLikesForPostController = async (req, res) => {
  try {
    const likes = await getLikesForPost(req.params.postId);
    return formatResponse(res, 200, "Likes retrieved", likes);
  } catch (error) {
    return formatResponse(res, 500, error.message);
  }
};

export const getLikesByUserController = async (req, res) => {
  try {
    const likes = await getLikesByUser(req.params.userId);
    return formatResponse(res, 200, "User likes retrieved", likes);
  } catch (error) {
    return formatResponse(res, 500, error.message);
  }
};
