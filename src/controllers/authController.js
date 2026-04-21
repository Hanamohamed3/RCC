import { validationResult } from "express-validator";
import { registerUser, loginUser,getAllUsers, getUserById,updateUser,deleteUser,requestPasswordReset,resetPassword } from "../services/authService.js";
import { formatResponse } from "../utils/response.js";


export const registerController = async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return formatResponse(res, 400, "Validation Error", errors.array());
    }

    const { fullName, email, password, role ,latitude, longitude} = req.body;
    const user = await registerUser({ fullName, email, password, role,latitude, longitude });

    return formatResponse(res, 201, "User registered successfully", user);
  } catch (error) {
    return formatResponse(res, 500, error.message);
  }
};

export const loginController = async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return formatResponse(res, 400, "Validation Error", errors.array());
    }

    const { email, password } = req.body;
    const response = await loginUser({ email, password });

    return formatResponse(res, 200, "Login successful", {
      token: response.token,
      user: response.user,
    });
  } catch (error) {
    return formatResponse(res, 500, error.message);
  }
};



export const getUsers = async (req, res) => {
  try {
    const users = await getAllUsers(req.user.id);
    res.status(200).json({ status: "success", data: users });
  } catch (error) {
    res.status(500).json({ status: "error", message: error.message });
  }
};

export const getUser = async (req, res) => {
  try {
    const { id } = req.params;
    const user = await getUserById(id);
    if (!user) {
      return res.status(404).json({ status: "error", message: "User not found" });
    }
    res.status(200).json({ status: "success", data: user });
  } catch (error) {
    res.status(500).json({ status: "error", message: error.message });
  }
};



export const updateUserController = async (req, res) => {
  try {
    const { id } = req.params;

    if (req.user.id !== id) {
      return res.status(403).json({ status: "error", message: "Forbidden: You can only update your own account" });
    }

    const updatedUser = await updateUser(id, req.body);
    return res.status(200).json({ status: "success", data: updatedUser });
  } catch (error) {
    return res.status(500).json({ status: "error", message: error.message });
  }
};

export const deleteUserController = async (req, res) => {
  try {
    const { id } = req.params;

    if (req.user.id !== id) {
      return res.status(403).json({ status: "error", message: "Forbidden: You can only delete your own account" });
    }

    await deleteUser(id);
    return res.status(200).json({ status: "success", message: "User deleted successfully" });
  } catch (error) {
    return res.status(500).json({ status: "error", message: error.message });
  }
};


export const forgotPasswordController = async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return formatResponse(res, 400, "Validation Error", errors.array());
    }

    const { email } = req.body;
    const result = await requestPasswordReset(email);

    return formatResponse(res, 200, "OTP sent to your email", result);
  } catch (error) {
    return formatResponse(res, 500, error.message);
  }
};

export const resetPasswordController = async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return formatResponse(res, 400, "Validation Error", errors.array());
    }

    const { email, otp, newPassword } = req.body;
    const result = await resetPassword(email, otp, newPassword);

    return formatResponse(res, 200, "Password reset successful", result);
  } catch (error) {
    return formatResponse(res, 500, error.message);
  }
};