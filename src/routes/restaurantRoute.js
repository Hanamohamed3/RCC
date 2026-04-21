import express from "express";
import {createRestaurantController,getRestaurantsController,getRestaurantController,updateRestaurantController,deleteRestaurantController, getRestaurantsByTypeController,} from "../controllers/restaurantController.js";
import {validateRestaurant,restaurantIdValidator,} from "../validators/restaurantValidators.js";
import { authenticate, authorizeRole } from "../middlewares/authMiddleware.js";

const router = express.Router();

router.post("/", authenticate, authorizeRole("ADMIN"), validateRestaurant, createRestaurantController);
router.get("/", getRestaurantsController);
router.get("/:id", authenticate, restaurantIdValidator, getRestaurantController);
router.put("/:id", authenticate, authorizeRole("ADMIN"), restaurantIdValidator, updateRestaurantController);
router.delete("/:id", authenticate, authorizeRole("ADMIN"), restaurantIdValidator, deleteRestaurantController);
router.get("/type/:type", getRestaurantsByTypeController);

export default router;
