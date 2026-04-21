import { body, param } from "express-validator";

export const createGroupValidator = [body("name").notEmpty().isString().withMessage("Group name is required"),];
export const groupIdBodyValidator = [body("groupId").notEmpty().isString().withMessage("Group ID is required"),];
export const groupNameParamValidator = [param("name").notEmpty().isString().withMessage("Group name is required"),];
export const groupIdParamValidator = [param("groupId").notEmpty().isString().withMessage("Invalid Group ID"),];
