import prisma from "../config/prisma.js";
import { getIO } from "../utils/socket.js";

export const createGroup = async ({ name, userId }) => {
  const group = await prisma.group.create({
    data: { name },
  });

  // Add creator as first member
  await prisma.groupMember.create({
    data: { groupId: group.id, userId },
  });
getIO().emit("groupCreated", { group });
  return group;
};

export const getAllGroups = async () => {
  return await prisma.group.findMany({
    include: { members: { include: { user: true } } },
  });
};

export const getGroupByName = async (name) => {
  return await prisma.group.findFirst({
    where: { name },
    include: { members: { include: { user: true } } },
  });
};

export const joinGroup = async ({ groupId, userId }) => {
  const alreadyMember = await prisma.groupMember.findFirst({
    where: { groupId, userId },
  });

  if (alreadyMember) {
    return { message: "Already a member" };
  }

  const newMember = await prisma.groupMember.create({
    data: { groupId, userId },
  });
  getIO().to(groupId).emit("groupJoined", { groupId, userId });
return newMember;
};

export const leaveGroup = async ({ groupId, userId }) => {
  const member = await prisma.groupMember.findFirst({
    where: { groupId, userId },
  });

  if (!member) {
    return { message: "Not a member of this group" };
  }

  await prisma.groupMember.delete({ where: { id: member.id } });
  getIO().to(groupId).emit("groupLeft", { groupId, userId });
  return { message: "Left the group" };
};



export const sendGroupMessage = async ({ groupId, senderId, content }) => {
  // Check membership
  const isMember = await prisma.groupMember.findFirst({
    where: { groupId, userId: senderId },
  });

  if (!isMember) {
    throw new Error("User is not a member of this group");
  }

  const message = await prisma.groupMessage.create({
    data: {
      content,
      groupId,
      senderId,
    },
    include: { sender: true },
  });

  // Emit via socket
  getIO().to(groupId).emit("newGroupMessage", { message });

  return message;
};

export const getGroupMessages = async (groupId) => {
  return await prisma.groupMessage.findMany({
    where: { groupId },
    include: { sender: true },
    orderBy: { createdAt: "asc" },
  });
};


export const getUserGroups = async (userId) => {
  const groups = await prisma.groupMember.findMany({
    where: { userId },
    include: {
      group: {
        include: {
          members: {
            include: {
              user: true,
            },
          },
        },
      },
    },
  });

  // Return only the groups the user belongs to
  return groups.map((groupMember) => groupMember.group);
};
