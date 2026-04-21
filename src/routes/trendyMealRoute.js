import express from "express";
import {createTrendyMealController,getTrendyMealsController,getTrendyMealController,updateTrendyMealController,deleteTrendyMealController,} from "../controllers/trendyMealController.js";
import { validateTrendyMeal, trendyMealIdValidator } from "../validators/trendyMealValidators.js";
import { authenticate, authorizeRole } from "../middlewares/authMiddleware.js";

const router = express.Router();

router.post("/", authenticate, authorizeRole("ADMIN"), validateTrendyMeal, createTrendyMealController);
router.get("/", getTrendyMealsController);
router.get("/:id", authenticate, trendyMealIdValidator, getTrendyMealController);
router.put("/:id", authenticate, authorizeRole("ADMIN"), trendyMealIdValidator, updateTrendyMealController);
router.delete("/:id", authenticate, authorizeRole("ADMIN"), trendyMealIdValidator, deleteTrendyMealController);

export default router;
