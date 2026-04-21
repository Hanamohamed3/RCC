import prisma from "../config/prisma.js";

// TOGGLE Like (if already liked → remove, else → add)
export const toggleLike = async ({ userId, postId,storyId }) => {
   if (!postId && !storyId) throw new Error("Either postId or storyId is required");
  const existingLike = await prisma.like.findFirst({
    where: { userId, 
      ...(postId && { postId }),
      ...(storyId && { storyId }), },
  });

  if (existingLike) {
    // Unlike
    await prisma.like.delete({ where: { id: existingLike.id } });
    return { message:postId? "Post unliked": "Story unliked" };
  }

  // Like
  return await prisma.like.create({
    data: { userId, postId ,storyId},
  });
};

export const getLikesForPost = async (postId) => {
  return await prisma.like.findMany({
    where: { postId },
    include: { user: true },
  });
};

export const getLikesByUser = async (userId) => {
  return await prisma.like.findMany({
    where: { userId },
    include: { post: true },
  });
};
