import express from "express";

import { authenticate } from "../middlewares/authMiddleware.js"; // Assuming you have authentication middleware
import { addToWishlistController, checkWishlistStatusController, clearWishlistController, getWishlistController, getWishlistItemController, removeFromWishlistController } from "../controllers/wishlistController.js";
import { mealIdParamValidator, validateAddToWishlist, wishlistIdValidator } from "../validators/wishlistValidators.js";

const router = express.Router();

router.use(authenticate);

router.post("/", validateAddToWishlist, addToWishlistController);
router.get("/", getWishlistController);
router.get("/check/:mealId", mealIdParamValidator, checkWishlistStatusController);
router.get("/:id", wishlistIdValidator, getWishlistItemController);
router.delete("/:id", wishlistIdValidator, removeFromWishlistController);
router.delete("/", clearWishlistController);

export default router;