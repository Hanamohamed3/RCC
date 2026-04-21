import { validationResult } from "express-validator";
import {createOrder,getAllOrders,getOrderById,updateOrder,deleteOrder,} from "../services/orderService.js";
import { formatResponse } from "../utils/response.js";

export const createOrderController = async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return formatResponse(res, 400, "Validation error", errors.array());
    }

    const { mealId, quantity } = req.body;
    const userId = req.user.id; // from auth middleware

    const order = await createOrder({ userId, mealId, quantity });
    return formatResponse(res, 201, "Order created", order);
  } catch (error) {
    return formatResponse(res, 500, error.message);
  }
};

export const getOrdersController = async (req, res) => {
  try {
    const orders = await getAllOrders();
    return formatResponse(res, 200, "Orders retrieved", orders);
  } catch (error) {
    return formatResponse(res, 500, error.message);
  }
};

export const getOrderController = async (req, res) => {
  try {
    const order = await getOrderById(req.params.id);
    if (!order) return formatResponse(res, 404, "Order not found");
    return formatResponse(res, 200, "Order retrieved", order);
  } catch (error) {
    return formatResponse(res, 500, error.message);
  }
};

export const updateOrderController = async (req, res) => {
  try {
    const updated = await updateOrder(req.params.id, req.body.quantity);
    return formatResponse(res, 200, "Order updated", updated);
  } catch (error) {
    return formatResponse(res, 500, error.message);
  }
};

export const deleteOrderController = async (req, res) => {
  try {
    await deleteOrder(req.params.id);
    return formatResponse(res, 200, "Order deleted");
  } catch (error) {
    return formatResponse(res, 500, error.message);
  }
};
