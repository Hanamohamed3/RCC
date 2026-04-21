import {createNotification,getNotifications,getNotificationById,deleteNotification,} from "../services/notificationService.js";
import { formatResponse } from "../utils/response.js";

export const createNotificationController = async (req, res) => {
  try {
    const { message, userId } = req.body;
    const notification = await createNotification({ message, userId });
    return formatResponse(res, 201, "Notification created", notification);
  } catch (error) {
    return formatResponse(res, 500, error.message);
  }
};

export const getNotificationsController = async (req, res) => {
  try {
    const { userId } = req.query;
    const notifications = await getNotifications(userId);
    return formatResponse(res, 200, "Notifications retrieved", notifications);
  } catch (error) {
    return formatResponse(res, 500, error.message);
  }
};

export const getNotificationByIdController = async (req, res) => {
  try {
    const { id } = req.params;
    const notification = await getNotificationById(id);
    if (!notification) return formatResponse(res, 404, "Notification not found");
    return formatResponse(res, 200, "Notification retrieved", notification);
  } catch (error) {
    return formatResponse(res, 500, error.message);
  }
};

export const deleteNotificationController = async (req, res) => {
  try {
    const { id } = req.params;
    await deleteNotification(id);
    return formatResponse(res, 200, "Notification deleted");
  } catch (error) {
    return formatResponse(res, 500, error.message);
  }
};
