import express from "express";
import { registerController, loginController,getUsers,getUser, updateUserController, deleteUserController, resetPasswordController, forgotPasswordController, } from "../controllers/authController.js";
import { validateRegister, validateLogin, userIdValidator,validateForgotPassword,validateResetPassword } from "../validators/authValidators.js";
import { authenticate,authorizeRole } from "../middlewares/authMiddleware.js";

const router = express.Router();

router.post("/register", validateRegister, registerController);
router.post("/login", validateLogin, loginController);
router.get("/", authenticate, getUsers);
router.get("/:id", authenticate, userIdValidator, getUser);
router.put("/:id", authenticate, userIdValidator, authorizeRole("CLIENT"),updateUserController);
router.delete("/:id", authenticate, userIdValidator, authorizeRole("CLIENT"),deleteUserController);

router.post("/request-reset", validateForgotPassword, forgotPasswordController);
router.post("/reset-password", resetPasswordController);

export default router;
