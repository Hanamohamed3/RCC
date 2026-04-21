import prisma from "../config/prisma.js";

export const createProfile = async (userId, { username, latitude, longitude, bio }) => {
  return await prisma.profile.create({
    data: {
      userId,
      username,
      latitude, longitude,
      bio,
    },
    include: { user: true },
  });
};

export const getProfile = async (userId) => {
  return await prisma.profile.findUnique({
    where: { userId },
    include: { user: true },
  });
};

export const updateProfile = async (userId, { username, latitude, longitude, bio }) => {
  return await prisma.profile.update({
    where: { userId },
    data: {
      username,
      latitude, longitude,
      bio,
    },
    include: { user: true },
  });
};

export const deleteProfile = async (userId) => {
  return await prisma.profile.delete({
    where: { userId },
  });
};
