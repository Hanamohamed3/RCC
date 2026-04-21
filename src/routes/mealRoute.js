import express from "express";
import {createMealController,getMealsController,getMealController,updateMealController,deleteMealController, getMealsByLocationController, getFilteredMealsController, uploadMealImage,} from "../controllers/mealController.js";
import { validateMeal, mealIdValidator } from "../validators/mealValidators.js";
import { authenticate, authMiddleware, authorizeRole } from "../middlewares/authMiddleware.js";
import { upload } from "../middlewares/upload.js";
const router = express.Router();

router.post("/",authMiddleware,authorizeRole("ADMIN"),upload.single("image"),createMealController);
router.get("/", getMealsController);
router.get("/filters/search", getFilteredMealsController);
router.get("/nearby", getMealsByLocationController);
router.get("/:id", authenticate, mealIdValidator, getMealController);
router.put("/:id", authenticate, authorizeRole(["ADMIN","CLIENT"]), mealIdValidator, updateMealController);
router.delete("/:id", authenticate, authorizeRole("ADMIN"), mealIdValidator, deleteMealController);
export default router;
