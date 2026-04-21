import prisma from "../config/prisma.js";

export const startConversation = async (userId1, userId2) => {
  if (userId1 === userId2) throw new Error("Invalid participants");

  const existing = await prisma.conversation.findFirst({
    where: {
      members: {
        every: {
          userId: { in: [userId1, userId2] },
        },
      },
    },
    include: { members: true },
  });

  if (existing) return existing;

  return await prisma.conversation.create({
    data: {
      members: {
        create: [{ userId: userId1 }, { userId: userId2 }],
      },
    },
    include: { members: true },
  });
};

export const sendMessage = async (conversationId, senderId, content) => {
  return await prisma.message.create({
    data: {
      content,
      conversationId,
      senderId,
    },
  });
};

export const getMessages = async (conversationId) => {
  return await prisma.message.findMany({
    where: { conversationId },
    include: { sender: { select: { id: true, fullName: true } } },
    orderBy: { createdAt: "asc" },
  });
};

export const getUserConversations = async (userId) => {
  return await prisma.conversation.findMany({
    where: { members: { some: { userId } } },
    include: {
      members: { include: { user: { select: { id: true, fullName: true } } } },
    },
  });
};


export const getConversationWithUser = async (currentUserId, otherUserId) => {
  if (currentUserId === otherUserId) throw new Error("Invalid participants");

  const conversation = await prisma.conversation.findFirst({
    where: {
      members: {
        every: {
          userId: { in: [currentUserId, otherUserId] },
        },
      },
    },
    include: {
      members: { include: { user: { select: { id: true, fullName: true } } } },
      messages: {
        orderBy: { createdAt: "asc" },
        include: { sender: { select: { id: true, fullName: true } } },
      },
    },
  });

  return conversation;
};
