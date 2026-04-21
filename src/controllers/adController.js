import { validationResult } from "express-validator";
import {createAd,getAllAds,getAdById,updateAd,deleteAd,} from "../services/adService.js";
import { formatResponse } from "../utils/response.js";

export const createAdController = async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return formatResponse(res, 400, "Validation Error", errors.array());
    }

    const ad = await createAd(req.body);
    return formatResponse(res, 201, "Ad created", ad);
  } catch (error) {
    return formatResponse(res, 500, error.message);
  }
};

export const getAdsController = async (req, res) => {
  try {
    const ads = await getAllAds();
    return formatResponse(res, 200, "Ads retrieved", ads);
  } catch (error) {
    return formatResponse(res, 500, error.message);
  }
};

export const getAdController = async (req, res) => {
  try {
    const { id } = req.params;
    const ad = await getAdById(id);
    if (!ad) {
      return formatResponse(res, 404, "Ad not found");
    }
    return formatResponse(res, 200, "Ad retrieved", ad);
  } catch (error) {
    return formatResponse(res, 500, error.message);
  }
};

export const updateAdController = async (req, res) => {
  try {
    const { id } = req.params;
    const updated = await updateAd(id, req.body);
    return formatResponse(res, 200, "Ad updated", updated);
  } catch (error) {
    return formatResponse(res, 500, error.message);
  }
};

export const deleteAdController = async (req, res) => {
  try {
    const { id } = req.params;
    await deleteAd(id);
    return formatResponse(res, 200, "Ad deleted");
  } catch (error) {
    return formatResponse(res, 500, error.message);
  }
};
