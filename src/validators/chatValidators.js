import { body, param } from "express-validator";

export const validateStartConversation = [body("friendId").isString().withMessage("Friend ID must be a string"),];

export const validateSendMessage = [
  param("conversationId").isString().withMessage("Conversation ID must be a string"),
  body("content").notEmpty().withMessage("Message content is required"),
];

export const validateGetMessages = [param("conversationId").isString().withMessage("Conversation ID must be a string"),];
