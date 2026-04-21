import { createProfile, getProfile, updateProfile, deleteProfile } from "../services/profileService.js";

export const createProfileController = async (req, res) => {
  try {
    const userId = req.user.id; // from JWT
    const profile = await createProfile(userId, req.body);
    res.status(201).json({ status: "success", data: profile });
  } catch (error) {
    res.status(500).json({ status: "error", message: error.message });
  }
};

export const getProfileController = async (req, res) => {
  try {
    const userId = req.user.id;
    const profile = await getProfile(userId);
    if (!profile) {
      return res.status(404).json({ status: "error", message: "Profile not found" });
    }
    res.status(200).json({ status: "success", data: profile });
  } catch (error) {
    res.status(500).json({ status: "error", message: error.message });
  }
};

export const updateProfileController = async (req, res) => {
  try {
    const userId = req.user.id;
    const profile = await updateProfile(userId, req.body);
    res.status(200).json({ status: "success", data: profile });
  } catch (error) {
    res.status(500).json({ status: "error", message: error.message });
  }
};

export const deleteProfileController = async (req, res) => {
  try {
    const userId = req.user.id;
    await deleteProfile(userId);
    res.status(200).json({ status: "success", message: "Profile deleted successfully" });
  } catch (error) {
    res.status(500).json({ status: "error", message: error.message });
  }
};
