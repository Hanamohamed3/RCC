import prisma from "../config/prisma.js";

export const addGroupMember = async ({ groupId, userId }) => {
  return await prisma.groupMember.create({
    data: { groupId, userId },
    include: { user: true, group: true },
  });
};

export const getGroupMembers = async (groupId) => {
  return await prisma.groupMember.findMany({
    where: { groupId },
    include: { user: true },
  });
};

export const getGroupMemberById = async (id) => {
  return await prisma.groupMember.findUnique({
    where: { id },
    include: { user: true, group: true },
  });
};

export const removeGroupMember = async (id) => {
  return await prisma.groupMember.delete({
    where: { id },
  });
};
