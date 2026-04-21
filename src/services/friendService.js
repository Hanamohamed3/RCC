import prisma from "../config/prisma.js";

export const sendFriendRequest = async (requesterId, addresseeId) => {
  if (requesterId === addresseeId) throw new Error("You cannot add yourself");

  const existing = await prisma.friend.findFirst({
    where: {
      OR: [
        { requesterId, addresseeId },
        { requesterId: addresseeId, addresseeId: requesterId },
      ],
    },
  });

  if (existing) throw new Error("Friend request already exists");

  return await prisma.friend.create({
    data: {
      requesterId,
      addresseeId,
      status: "PENDING",
    },
  });
};

export const respondFriendRequest = async (requestId, userId, status) => {
  const request = await prisma.friend.findUnique({ where: { id: requestId } });
  if (!request) throw new Error("Friend request not found");

  if (request.addresseeId !== userId) throw new Error("Not authorized");

  return await prisma.friend.update({
    where: { id: requestId },
    data: { status },
  });
};

export const getFriends = async (userId) => {
  return await prisma.friend.findMany({
    where: {
      OR: [
        { requesterId: userId, status: "ACCEPTED" },
        { addresseeId: userId, status: "ACCEPTED" },
      ],
    },
    include: {
      requester: { select: { id: true, fullName: true, email: true } },
      addressee: { select: { id: true, fullName: true, email: true } },
    },
  });
};

export const getPendingRequests = async (userId) => {
  return await prisma.friend.findMany({
    where: { addresseeId: userId, status: "PENDING" },
    include: {
      requester: { select: { id: true, fullName: true, email: true } },
    },
  });
};
