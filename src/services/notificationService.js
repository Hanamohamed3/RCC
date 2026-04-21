import prisma from "../config/prisma.js";

export const createNotification = async ({ message, userId }) => {
  return await prisma.notification.create({
    data: { message, userId },
    include: { user: true },
  });
};

// Get all notifications (optionally filter by userId)
export const getNotifications = async (userId) => {
  return await prisma.notification.findMany({
    where: userId ? { userId } : {},
    orderBy: { createdAt: "desc" },
    include: { user: true },
  });
};

export const getNotificationById = async (id) => {
  return await prisma.notification.findUnique({
    where: { id },
    include: { user: true },
  });
};

export const deleteNotification = async (id) => {
  return await prisma.notification.delete({
    where: { id },
  });
};
