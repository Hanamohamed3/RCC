import { validationResult } from "express-validator";
import {createTrendyMeal,getAllTrendyMeals,getTrendyMealById,updateTrendyMeal,deleteTrendyMeal,} from "../services/trendyMealService.js";
import { formatResponse } from "../utils/response.js";

export const createTrendyMealController = async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return formatResponse(res, 400, "Validation Error", errors.array());
    }

    const meal = await createTrendyMeal(req.body);
    return formatResponse(res, 201, "Trendy meal created", meal);
  } catch (error) {
    return formatResponse(res, 500, error.message);
  }
};

export const getTrendyMealsController = async (req, res) => {
  try {
    const meals = await getAllTrendyMeals();
    return formatResponse(res, 200, "Trendy meals retrieved", meals);
  } catch (error) {
    return formatResponse(res, 500, error.message);
  }
};

export const getTrendyMealController = async (req, res) => {
  try {
    const { id } = req.params;
    const meal = await getTrendyMealById(id);
    if (!meal) {
      return formatResponse(res, 404, "Trendy meal not found");
    }
    return formatResponse(res, 200, "Trendy meal retrieved", meal);
  } catch (error) {
    return formatResponse(res, 500, error.message);
  }
};

export const updateTrendyMealController = async (req, res) => {
  try {
    const { id } = req.params;
    const updated = await updateTrendyMeal(id, req.body);
    return formatResponse(res, 200, "Trendy meal updated", updated);
  } catch (error) {
    return formatResponse(res, 500, error.message);
  }
};

export const deleteTrendyMealController = async (req, res) => {
  try {
    const { id } = req.params;
    await deleteTrendyMeal(id);
    return formatResponse(res, 200, "Trendy meal deleted");
  } catch (error) {
    return formatResponse(res, 500, error.message);
  }
};
