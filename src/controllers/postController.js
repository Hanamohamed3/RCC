import { validationResult } from "express-validator";
import {createPost,getAllPosts,getPostsByUser,getPostById,updatePost,deletePost,} from "../services/postService.js";
import { formatResponse } from "../utils/response.js";

export const createPostController = async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) return formatResponse(res, 400, "Validation error", errors.array());

    const { content } = req.body;
    const userId = req.user.id;

    const post = await createPost({ userId, content });
    return formatResponse(res, 201, "Post created", post);
  } catch (error) {
    return formatResponse(res, 500, error.message);
  }
};

export const getPostsController = async (req, res) => {
  try {
    const posts = await getAllPosts();
    return formatResponse(res, 200, "Posts retrieved", posts);
  } catch (error) {
    return formatResponse(res, 500, error.message);
  }
};

export const getPostsByUserController = async (req, res) => {
  try {
    const posts = await getPostsByUser(req.params.userId);
    return formatResponse(res, 200, "User posts retrieved", posts);
  } catch (error) {
    return formatResponse(res, 500, error.message);
  }
};

export const getPostController = async (req, res) => {
  try {
    const post = await getPostById(req.params.id);
    if (!post) return formatResponse(res, 404, "Post not found");
    return formatResponse(res, 200, "Post retrieved", post);
  } catch (error) {
    return formatResponse(res, 500, error.message);
  }
};

export const updatePostController = async (req, res) => {
  try {
    const updated = await updatePost(req.params.id, req.user.id, req.body);
    return formatResponse(res, 200, "Post updated", updated);
  } catch (error) {
    return formatResponse(res, 500, error.message);
  }
};

export const deletePostController = async (req, res) => {
  try {
    await deletePost(req.params.id, req.user.id);
    return formatResponse(res, 200, "Post deleted");
  } catch (error) {
    return formatResponse(res, 500, error.message);
  }
};
