import { body, param } from "express-validator";

export const addGroupMemberValidator = [
  body("groupId").notEmpty().withMessage("GroupId is required"),
  body("userId").notEmpty().withMessage("UserId is required"),];

export const groupMemberIdParamValidator = [param("id").notEmpty().withMessage("GroupMember ID is required"),];
