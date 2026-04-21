import  jwt  from "jsonwebtoken";
import { startConversation, sendMessage, getMessages, getUserConversations, getConversationWithUser } from "../services/chatService.js";
import { formatResponse } from "../utils/response.js";
import { getIO } from "../utils/socket.js";

export const startConversationController = async (req, res) => {
  try {
    const { friendId } = req.body;
    const convo = await startConversation(req.user.id, friendId);
    return formatResponse(res, 201, "Conversation started", convo);
  } catch (err) {
    return formatResponse(res, 400, err.message);
  }
};

export const sendMessageController = async (req, res) => {
  try {
    const { content } = req.body;
    const { conversationId } = req.params;

    const msg = await sendMessage(conversationId, req.user.id, content);

    const io = getIO();
    io.to(conversationId).emit("newMessage", msg);

    return formatResponse(res, 201, "Message sent", msg);
  } catch (err) {
    return formatResponse(res, 400, err.message);
  }
};

export const getMessagesController = async (req, res) => {
  try {
    const { conversationId } = req.params;
    const messages = await getMessages(conversationId);
    return formatResponse(res, 200, "Messages retrieved", messages);
  } catch (err) {
    return formatResponse(res, 400, err.message);
  }
};

export const getConversationsController = async (req, res) => {
  try {
    const conversations = await getUserConversations(req.user.id);
    return formatResponse(res, 200, "User conversations", conversations);
  } catch (err) {
    return formatResponse(res, 400, err.message);
  }
};


export const getConversation = async (req, res) => {
  try {
    const token = req.headers.authorization?.split(" ")[1];
    if (!token) {
      return res.status(401).json({ message: "Unauthorized: No token" });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET || "supersecret");
    const currentUserId = decoded.id;

    const { otherUserId } = req.params;

    const conversation = await getConversationWithUser(currentUserId, otherUserId);

    if (!conversation) {
      return res.status(404).json({ message: "Conversation not found" });
    }

    res.json({ status: "success", data: conversation });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};
