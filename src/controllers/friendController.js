import { validationResult } from "express-validator";
import { sendFriendRequest, respondFriendRequest, getFriends, getPendingRequests } from "../services/friendService.js";
import { formatResponse } from "../utils/response.js";

export const sendRequestController = async (req, res) => {
  try {
    const { addresseeId } = req.body;
    const request = await sendFriendRequest(req.user.id, addresseeId);
    return formatResponse(res, 201, "Friend request sent", request);
  } catch (err) {
    return formatResponse(res, 400, err.message);
  }
};

export const respondRequestController = async (req, res) => {
  try {
    const { requestId, status } = req.body; // status = ACCEPTED / REJECTED
    const response = await respondFriendRequest(requestId, req.user.id, status);
    return formatResponse(res, 200, `Friend request ${status}`, response);
  } catch (err) {
    return formatResponse(res, 400, err.message);
  }
};

export const getFriendsController = async (req, res) => {
  try {
    const friends = await getFriends(req.user.id);
    return formatResponse(res, 200, "Friends list", friends);
  } catch (err) {
    return formatResponse(res, 400, err.message);
  }
};

export const getPendingController = async (req, res) => {
  try {
    const pending = await getPendingRequests(req.user.id);
    return formatResponse(res, 200, "Pending requests", pending);
  } catch (err) {
    return formatResponse(res, 400, err.message);
  }
};
