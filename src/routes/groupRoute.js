import express from "express";
import {createGroupController,getAllGroupsController,getGroupByNameController,getGroupMessagesController,getGroupsForUser,joinGroupController,leaveGroupController, sendGroupMessageController,} from "../controllers/groupController.js";
import {createGroupValidator,groupIdBodyValidator, groupNameParamValidator,} from "../validators/groupValidators.js";
import { authenticate } from "../middlewares/authMiddleware.js";

const router = express.Router();

// Create group
router.post("/", authenticate, createGroupValidator, createGroupController);

// Get all groups
router.get("/", authenticate, getAllGroupsController);

router.get("/name/:name", authenticate, groupNameParamValidator, getGroupByNameController);

// Join group
router.post("/join", authenticate, groupIdBodyValidator, joinGroupController);

// Leave group
router.post("/leave", authenticate, groupIdBodyValidator, leaveGroupController);


router.post("/message", authenticate, sendGroupMessageController);

router.get("/:groupId/messages", authenticate, getGroupMessagesController);

router.get("/my-groups", authenticate, getGroupsForUser);

export default router;
