import prisma from "../config/prisma.js";

export const createStory = async ({ content, imageUrl, userId, expiresAt }) => {
  return await prisma.story.create({
    data: {
      content,
      imageUrl,
      userId,
      expiresAt,
    },
    include: { user: true, likes: true },
  });
};

// export const getAllStories = async () => {
//   return await prisma.story.findMany({
//     include: { user: true, likes: true },
//     orderBy: { createdAt: "desc" },
//   });
// };

export const getAllStories = async (currentUserId) => {
  return await prisma.user.findMany({
    where: {
      id: { not: currentUserId },
      stories: {
        some: {
          OR: [
            { expiresAt: null },
            { expiresAt: { gt: new Date() } },
          ],
        },
      },
    },
    select: {
      id: true,
      fullName: true,
      profile: {
        select: { username: true },
      },
      stories: {
        where: {
          OR: [
            { expiresAt: null },
            { expiresAt: { gt: new Date() } },
          ],
        },
        select: {
          id: true,
          content: true,
          imageUrl: true,
          createdAt: true,
          expiresAt: true,
          likes: true,
        },
        orderBy: { createdAt: "desc" },
      },
    },
  });
};


export const getStoryById = async (id) => {
  return await prisma.story.findUnique({
    where: { id },
    include: { user: true, likes: true },
  });
};

export const updateStory = async (id, data) => {
  return await prisma.story.update({
    where: { id },
    data,
    include: { user: true, likes: true },
  });
};

export const deleteStory = async (id) => {
  return await prisma.story.delete({
    where: { id },
  });
};



export const getStoriesByUserId = async (userId) => {
  return await prisma.story.findMany({
    where: {
      userId,
      OR: [
        { expiresAt: null },
        { expiresAt: { gt: new Date() } },
      ],
    },
    select: {
      id: true,
      content: true,
      imageUrl: true,
      createdAt: true,
      expiresAt: true,
      likes: true,
      user: {
        select: {
          id: true,
          fullName: true,
          profile: {
            select: { username: true },
          },
        },
      },
    },
    orderBy: { createdAt: "desc" },
  });
};



export const getFriendsStories = async (currentUserId) => {
  // Find accepted friends (bidirectional)
  const friends = await prisma.friend.findMany({
    where: {
      status: "ACCEPTED",
      OR: [
        { requesterId: currentUserId },
        { addresseeId: currentUserId },
      ],
    },
    select: {
      requesterId: true,
      addresseeId: true,
    },
  });

  // Extract all friend IDs (exclude the current user)
  const friendIds = friends.map((f) =>
    f.requesterId === currentUserId ? f.addresseeId : f.requesterId
  );

  if (friendIds.length === 0) return [];

  // Fetch active stories of friends
  const stories = await prisma.story.findMany({
    where: {
      userId: { in: friendIds },
      OR: [
        { expiresAt: null },
        { expiresAt: { gt: new Date() } },
      ],
    },
    include: {
      user: {
        select: {
          id: true,
          fullName: true,
          profile: {
            select: { username: true },
          },
        },
      },
      likes: true,
    },
    orderBy: { createdAt: "desc" },
  });

  return stories;
};

