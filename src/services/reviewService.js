import prisma from "../config/prisma.js";

export const createReview = async ({ userId, restaurantId, rating, comment }) => {
  const restaurant = await prisma.restaurant.findUnique({ where: { id: restaurantId } });
  if (!restaurant) throw new Error("Restaurant not found");

  return await prisma.review.create({
    data: { userId, restaurantId, rating, comment },
    include: { user: true, restaurant: true },
  });
};

export const getAllReviews = async () => {
  return await prisma.review.findMany({
    include: { user: true, restaurant: true },
  });
};

export const getReviewsByRestaurant = async (restaurantId) => {
  return await prisma.review.findMany({
    where: { restaurantId },
    include: { user: true },
  });
};

export const getReviewById = async (id) => {
  return await prisma.review.findUnique({
    where: { id },
    include: { user: true, restaurant: true },
  });
};

export const updateReview = async (id, userId, data) => {
  const review = await prisma.review.findUnique({ where: { id } });
  if (!review) throw new Error("Review not found");
  if (review.userId !== userId) throw new Error("Unauthorized");

  return await prisma.review.update({
    where: { id },
    data,
  });
};

export const deleteReview = async (id, userId) => {
  const review = await prisma.review.findUnique({ where: { id } });
  if (!review) throw new Error("Review not found");
  if (review.userId !== userId) throw new Error("Unauthorized");

  return await prisma.review.delete({ where: { id } });
};
