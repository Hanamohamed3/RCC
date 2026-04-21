import express from "express";
import {createMealTagController,getAllMealTagsController,getMealTagByIdController,updateMealTagController,deleteMealTagController,} from "../controllers/mealTagController.js";
import { validateMealTag } from "../validators/mealTagValidators.js";

const router = express.Router();

router.post("/", validateMealTag, createMealTagController);
router.get("/", getAllMealTagsController);
router.get("/:id", getMealTagByIdController);
router.put("/:id", updateMealTagController);
router.delete("/:id", deleteMealTagController);

export default router;
