import prisma from "../config/prisma.js";

export const createOrder = async ({ userId, mealId, quantity }) => {
  const meal = await prisma.meal.findUnique({ where: { id: mealId } });
  if (!meal) throw new Error("Meal not found");

  const totalCal = meal.calories * quantity;
  const totalPrice = meal.price * quantity;

  return await prisma.order.create({
    data: {
      userId,
      mealId,
      restaurantId: meal.restaurantId,
      quantity,
      totalCal,
      totalPrice,
    },
    include: { meal: true, user: true ,restaurant: true},
  });
};

export const getAllOrders = async () => {
  return await prisma.order.findMany({
    include: { meal: true, user: true },
  });
};

export const getOrderById = async (id) => {
  return await prisma.order.findUnique({
    where: { id },
    include: { meal: true, user: true },
  });
};

// UPDATE order (quantity only)
export const updateOrder = async (id, quantity) => {
  const order = await prisma.order.findUnique({ where: { id }, include: { meal: true } });
  if (!order) throw new Error("Order not found");

  const totalCal = order.meal.calories * quantity;
  const totalPrice = order.meal.price * quantity;

  return await prisma.order.update({
    where: { id },
    data: { quantity, totalCal, totalPrice },
    include: { meal: true, user: true, restaurant: true },
  });
};

export const deleteOrder = async (id) => {
  return await prisma.order.delete({ where: { id } });
};
