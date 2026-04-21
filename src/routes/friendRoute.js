import express from "express";
import {sendRequestController,respondRequestController,getFriendsController,getPendingController,} from "../controllers/friendController.js";
import { authenticate } from "../middlewares/authMiddleware.js";
import { validateRespondFriendRequest, validateSendFriendRequest } from "../validators/friendValidators.js";


const router = express.Router();

router.post("/request", authenticate, validateSendFriendRequest, sendRequestController);
router.put("/respond", authenticate, validateRespondFriendRequest, respondRequestController);
router.get("/", authenticate, getFriendsController);
router.get("/pending", authenticate, getPendingController);

export default router;
