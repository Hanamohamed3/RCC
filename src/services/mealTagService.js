import prisma from "../config/prisma.js";

export const createMealTag = async (data) => {
  return await prisma.mealTag.create({
    data,
  });
};

export const getAllMealTags = async () => {
  return await prisma.mealTag.findMany({
    include: { meal: true },
  });
};

export const getMealTagById = async (id) => {
  return await prisma.mealTag.findUnique({
    where: { id },
    include: { meal: true },
  });
};

export const updateMealTag = async (id, data) => {
  return await prisma.mealTag.update({
    where: { id },
    data,
  });
};

export const deleteMealTag = async (id) => {
  return await prisma.mealTag.delete({
    where: { id },
  });
};
