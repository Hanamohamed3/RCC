import {addGroupMember,getGroupMembers,getGroupMemberById,removeGroupMember,} from "../services/groupMemberService.js";
import { formatResponse } from "../utils/response.js";

export const addGroupMemberController = async (req, res) => {
  try {
    const { groupId, userId } = req.body;
    const member = await addGroupMember({ groupId, userId });
    return formatResponse(res, 201, "User added to group", member);
  } catch (error) {
    return formatResponse(res, 500, error.message);
  }
};

export const getGroupMembersController = async (req, res) => {
  try {
    const { groupId } = req.params;
    const members = await getGroupMembers(groupId);
    return formatResponse(res, 200, "Group members retrieved", members);
  } catch (error) {
    return formatResponse(res, 500, error.message);
  }
};

export const getGroupMemberByIdController = async (req, res) => {
  try {
    const { id } = req.params;
    const member = await getGroupMemberById(id);
    if (!member) return formatResponse(res, 404, "Group member not found");
    return formatResponse(res, 200, "Group member retrieved", member);
  } catch (error) {
    return formatResponse(res, 500, error.message);
  }
};

export const removeGroupMemberController = async (req, res) => {
  try {
    const { id } = req.params;
    await removeGroupMember(id);
    return formatResponse(res, 200, "Member removed from group");
  } catch (error) {
    return formatResponse(res, 500, error.message);
  }
};
