import prisma from "../config/prisma.js";

export const createPost = async ({ userId, content }) => {
  return await prisma.post.create({
    data: { userId, content },
    include: { user: true, likes: true },
  });
};

export const getAllPosts = async () => {
  return await prisma.post.findMany({
    include: { user: true, likes: true },
    orderBy: { createdAt: "desc" },
  });
};

export const getPostsByUser = async (userId) => {
  return await prisma.post.findMany({
    where: { userId },
    include: { likes: true },
    orderBy: { createdAt: "desc" },
  });
};

export const getPostById = async (id) => {
  return await prisma.post.findUnique({
    where: { id },
    include: { user: true, likes: true },
  });
};

// UPDATE post (only owner)
export const updatePost = async (id, userId, data) => {
  const post = await prisma.post.findUnique({ where: { id } });
  if (!post) throw new Error("Post not found");
  if (post.userId !== userId) throw new Error("Unauthorized");

  return await prisma.post.update({
    where: { id },
    data,
  });
};

// DELETE post (only owner)
export const deletePost = async (id, userId) => {
  const post = await prisma.post.findUnique({ where: { id } });
  if (!post) throw new Error("Post not found");
  if (post.userId !== userId) throw new Error("Unauthorized");

  return await prisma.post.delete({ where: { id } });
};
