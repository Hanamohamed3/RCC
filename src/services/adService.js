import prisma from "../config/prisma.js";

export const createAd = async ({ title, description, imageUrl, startDate, endDate, restaurantId }) => {
  return await prisma.ad.create({
    data: {
      title,
      description,
      imageUrl,
      startDate: new Date(startDate),
      endDate: new Date(endDate),
      restaurantId,
    },
  });
};

export const getAllAds = async () => {
  return await prisma.ad.findMany({
    include: {
      restaurant: true, 
    },
  });
};

export const getAdById = async (id) => {
  return await prisma.ad.findUnique({
    where: { id },
    include: {
      restaurant: true,
    },
  });
};

export const updateAd = async (id, data) => {
  if (data.startDate) data.startDate = new Date(data.startDate);
  if (data.endDate) data.endDate = new Date(data.endDate);

  return await prisma.ad.update({
    where: { id },
    data,
  });
};

export const deleteAd = async (id) => {
  return await prisma.ad.delete({
    where: { id },
  });
};
