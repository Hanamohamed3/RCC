import { body, param } from "express-validator";

export const validateSendFriendRequest = [
  body("addresseeId")
    .notEmpty()
    .withMessage("Addressee ID is required")
    .isString()
    .withMessage("Addressee ID must be a string"),
];

export const validateRespondFriendRequest = [param("id").isInt().withMessage("Friend request ID must be a number"),
  body("status").notEmpty().withMessage("Status is required").isIn(["ACCEPTED", "REJECTED"]).withMessage("Status must be ACCEPTED or REJECTED"),
];

export const validateRemoveFriend = [param("id").isInt().withMessage("Friend request ID must be a number"),];
