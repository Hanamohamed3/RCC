import express from "express";
import {createProfileController,getProfileController,updateProfileController,deleteProfileController,} from "../controllers/profileController.js";
import { authenticate } from "../middlewares/authMiddleware.js";
import { validateCreateProfile, validateUpdateProfile } from "../validators/profileValidators.js";


const router = express.Router();

router.post("/", authenticate, validateCreateProfile, createProfileController);
router.get("/", authenticate, getProfileController);
router.put("/", authenticate, validateUpdateProfile, updateProfileController);
router.delete("/", authenticate, deleteProfileController);

export default router;
