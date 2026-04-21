import express from "express";
import {startConversationController,sendMessageController,getMessagesController,getConversationsController, getConversation,} from "../controllers/chatController.js";
import {validateStartConversation,validateSendMessage,validateGetMessages,} from "../validators/chatValidators.js";
import { authenticate } from "../middlewares/authMiddleware.js";

const router = express.Router();

router.post("/", authenticate, validateStartConversation, startConversationController);
router.get("/", authenticate, getConversationsController);
router.post("/:conversationId/messages", authenticate, validateSendMessage, sendMessageController);
router.get("/:conversationId/messages", authenticate, validateGetMessages, getMessagesController);
router.get("/:otherUserId", authenticate,getConversation);

export default router;
