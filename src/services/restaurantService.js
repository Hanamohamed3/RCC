import prisma from "../config/prisma.js";

export const createRestaurant = async ({ name, type, latitude, longitude, distance, rating ,imageUrl, coverImageUrl }) => {
  return await prisma.restaurant.create({
    data: { name,type, latitude, longitude, distance, rating,imageUrl, coverImageUrl  },
  });
};

export const getAllRestaurants = async () => {
  return await prisma.restaurant.findMany({
    include: {
      meals: true,
      trendyMeals: true,
      reviews: {
      include: {
        user: true, 
      },
    },
      ads: true,
      order: true,
    },
  });
};

export const getRestaurantById = async (id) => {
  return await prisma.restaurant.findUnique({
    where: { id },
    include: {
      meals: true,
      trendyMeals: true,
      reviews: {
      include: {
        user: true, // include user details in each review
      },
    },
      ads: true,
      order: true,
    },
  });
};

export const updateRestaurant = async (id, data) => {
  return await prisma.restaurant.update({
    where: { id },
    data,
  });
};

export const deleteRestaurant = async (id) => {
  return await prisma.restaurant.delete({
    where: { id },
  });
};


export const getRestaurantsByType = async (type) => {
  return await prisma.restaurant.findMany({
    where: { type },
    include: {
      meals: true,
      trendyMeals: true,
      reviews: true,
      ads: true,
      order: true,
    },
  });
};
