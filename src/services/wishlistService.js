import prisma from "../config/prisma.js";

export const addToWishlist = async ({ userId, mealId }) => {
  // Check if the item already exists in wishlist
  const existingWishlistItem = await prisma.wishlist.findUnique({
    where: {
      userId_mealId: {
        userId,
        mealId
      }
    }
  });

  if (existingWishlistItem) {
    throw new Error("Meal is already in wishlist");
  }

  // Verify user exists
  const user = await prisma.user.findUnique({
    where: { id: userId }
  });

  if (!user) {
    throw new Error("User not found");
  }

  // Verify meal exists
  const meal = await prisma.meal.findUnique({
    where: { id: mealId }
  });

  if (!meal) {
    throw new Error("Meal not found");
  }

  return await prisma.wishlist.create({
    data: { userId, mealId },
    include: {
      user: {
        select: {
          id: true,
          fullName: true,
          email: true
        }
      },
      meal: {
        include: {
          restaurant: true
        },
      },
    }
  });
};

export const getUserWishlist = async (userId) => {
  // Verify user exists
  const user = await prisma.user.findUnique({
    where: { id: userId }
  });

  if (!user) {
    throw new Error("User not found");
  }

  return await prisma.wishlist.findMany({
    where: { userId },
    include: {
      meal: {
        include: {
          restaurant: true
        },
      },
      user: {
        select: {
          id: true,
          fullName: true,
          email: true
        }
      }
    },
    orderBy: {
      createdAt: 'desc'
    }
  });
};

export const getWishlistById = async (id) => {
  return await prisma.wishlist.findUnique({
    where: { id },
    include: {
      meal: true,
      user: {
        select: {
          id: true,
          fullName: true,
          email: true
        }
      }
    }
  });
};

export const removeFromWishlist = async (id) => {
  return await prisma.wishlist.delete({
    where: { id }
  });
};

export const clearUserWishlist = async (userId) => {
  // Verify user exists
  const user = await prisma.user.findUnique({
    where: { id: userId }
  });

  if (!user) {
    throw new Error("User not found");
  }

  return await prisma.wishlist.deleteMany({
    where: { userId }
  });
};

export const checkIfInWishlist = async (userId, mealId) => {
  return await prisma.wishlist.findUnique({
    where: {
      userId_mealId: {
        userId,
        mealId
      }
    }
  });
};