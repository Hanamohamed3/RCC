import { validationResult } from "express-validator";
import {createMealTag,getAllMealTags, getMealTagById,updateMealTag,deleteMealTag,} from "../services/mealTagService.js";

export const createMealTagController = async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const mealTag = await createMealTag(req.body);
    res.status(201).json(mealTag);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const getAllMealTagsController = async (req, res) => {
  try {
    const tags = await getAllMealTags();
    res.json(tags);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const getMealTagByIdController = async (req, res) => {
  try {
    const tag = await getMealTagById(req.params.id);
    if (!tag) return res.status(404).json({ error: "MealTag not found" });
    res.json(tag);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const updateMealTagController = async (req, res) => {
  try {
    const tag = await updateMealTag(req.params.id, req.body);
    res.json(tag);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const deleteMealTagController = async (req, res) => {
  try {
    await deleteMealTag(req.params.id);
    res.json({ message: "MealTag deleted successfully" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
