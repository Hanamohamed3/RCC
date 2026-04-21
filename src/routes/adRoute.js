import express from "express";
import {createAdController,getAdsController,getAdController,updateAdController,deleteAdController,} from "../controllers/adController.js";
import { validateAd, adIdValidator } from "../validators/adValidators.js";
import { authenticate, authorizeRole } from "../middlewares/authMiddleware.js";

const router = express.Router();

// Only ADMIN can manage ads
router.post("/", authenticate, authorizeRole("ADMIN"), validateAd, createAdController);
router.get("/", getAdsController);
router.get("/:id", adIdValidator, getAdController);
router.put("/:id", authenticate, authorizeRole("ADMIN"), adIdValidator, updateAdController);
router.delete("/:id", authenticate, authorizeRole("ADMIN"), adIdValidator, deleteAdController);

export default router;
