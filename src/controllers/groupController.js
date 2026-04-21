import { validationResult } from "express-validator";
import {createGroup,getAllGroups,getGroupByName,getGroupMessages,getUserGroups,joinGroup,leaveGroup, sendGroupMessage,} from "../services/groupService.js";
import { formatResponse } from "../utils/response.js";

export const createGroupController = async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) return formatResponse(res, 400, "Validation error", errors.array());

    const userId = req.user.id;
    const { name } = req.body;

    const group = await createGroup({ name, userId });
    return formatResponse(res, 201, "Group created successfully", group);
  } catch (error) {
    return formatResponse(res, 500, error.message);
  }
};

export const getAllGroupsController = async (req, res) => {
  try {
    const groups = await getAllGroups();
    return formatResponse(res, 200, "Groups retrieved successfully", groups);
  } catch (error) {
    return formatResponse(res, 500, error.message);
  }
};

export const getGroupByNameController = async (req, res) => {
  try {
    const { name } = req.params;
    const group = await getGroupByName(name);

    if (!group) {
      return formatResponse(res, 404, "Group not found");
    }

    return formatResponse(res, 200, "Group retrieved successfully", group);
  } catch (error) {
    return formatResponse(res, 500, error.message);
  }
};

export const joinGroupController = async (req, res) => {
  try {
    const userId = req.user.id;
    const { groupId } = req.body;

    const result = await joinGroup({ groupId, userId });
    return formatResponse(res, 200, "Joined group successfully", result);
  } catch (error) {
    return formatResponse(res, 500, error.message);
  }
};

export const leaveGroupController = async (req, res) => {
  try {
    const userId = req.user.id;
    const { groupId } = req.body;

    const result = await leaveGroup({ groupId, userId });
    return formatResponse(res, 200, result.message, result);
  } catch (error) {
    return formatResponse(res, 500, error.message);
  }
};


export const sendGroupMessageController = async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) return formatResponse(res, 400, "Validation error", errors.array());

    const senderId = req.user.id;
    const { groupId, content } = req.body;

    const message = await sendGroupMessage({ groupId, senderId, content });
    return formatResponse(res, 201, "Message sent successfully", message);
  } catch (error) {
    return formatResponse(res, 500, error.message);
  }
};

export const getGroupMessagesController = async (req, res) => {
  try {
    const { groupId } = req.params;

    const messages = await getGroupMessages(groupId);
    return formatResponse(res, 200, "Messages retrieved successfully", messages);
  } catch (error) {
    return formatResponse(res, 500, error.message);
  }
};


export const getGroupsForUser = async (req, res) => {
  try {
    const userId = req.user.id; // ✅ Correct way to get user ID from JWT middleware
    const groups = await getUserGroups(userId);

    res.status(200).json({
      status: "success",
      count: groups.length,
      data: groups,
    });
  } catch (error) {
    res.status(500).json({
      status: "error",
      message: error.message,
    });
  }
};