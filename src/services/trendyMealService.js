import prisma from "../config/prisma.js";

export const createTrendyMeal = async ({ name, description, price, imageUrl, restaurantId }) => {
  return await prisma.trendyMeal.create({
    data: { name, description, price, imageUrl, restaurantId },
  });
};

export const getAllTrendyMeals = async () => {
  return await prisma.trendyMeal.findMany({
    include: {
      restaurant: true,
    },
  });
};

export const getTrendyMealById = async (id) => {
  return await prisma.trendyMeal.findUnique({
    where: { id },
    include: {
      restaurant: true,
    },
  });
};

export const updateTrendyMeal = async (id, data) => {
  return await prisma.trendyMeal.update({
    where: { id },
    data,
  });
};

export const deleteTrendyMeal = async (id) => {
  return await prisma.trendyMeal.delete({
    where: { id },
  });
};
