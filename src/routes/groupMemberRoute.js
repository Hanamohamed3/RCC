import express from "express";
import {addGroupMemberController,getGroupMembersController,getGroupMemberByIdController,removeGroupMemberController,} from "../controllers/groupMemberController.js";
import {addGroupMemberValidator,groupMemberIdParamValidator,} from "../validators/groupMemberValidators.js";
import { authenticate } from "../middlewares/authMiddleware.js";

const router = express.Router();

// Add member to group
router.post("/", authenticate, addGroupMemberValidator, addGroupMemberController);

// Get all members of a group
router.get("/group/:groupId", authenticate, getGroupMembersController);

// Get single member
router.get("/:id", authenticate, groupMemberIdParamValidator, getGroupMemberByIdController);

// Remove member
router.delete("/:id", authenticate, groupMemberIdParamValidator, removeGroupMemberController);

export default router;
