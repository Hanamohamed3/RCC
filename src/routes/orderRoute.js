import express from "express";
import {createOrderController,getOrdersController,getOrderController,updateOrderController,deleteOrderController,} from "../controllers/orderController.js";
import { validateOrder, orderIdValidator } from "../validators/orderValidators.js";
import { authenticate } from "../middlewares/authMiddleware.js";

const router = express.Router();

// CLIENT can create order
router.post("/", authenticate, validateOrder, createOrderController);

// Both ADMIN and CLIENT can view orders
router.get("/", authenticate, getOrdersController);
router.get("/:id", authenticate, orderIdValidator, getOrderController);

// CLIENT can update/delete their own orders (check ownership in service if needed)
router.put("/:id", authenticate, orderIdValidator, updateOrderController);
router.delete("/:id", authenticate, orderIdValidator, deleteOrderController);

export default router;
