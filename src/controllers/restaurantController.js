import { validationResult } from "express-validator";
import {createRestaurant,getAllRestaurants,getRestaurantById,updateRestaurant,deleteRestaurant, getRestaurantsByType,} from "../services/restaurantService.js";
import { formatResponse } from "../utils/response.js";

export const createRestaurantController = async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return formatResponse(res, 400, "Validation Error", errors.array());
    }

    const restaurant = await createRestaurant(req.body);
    return formatResponse(res, 201, "Restaurant created", restaurant);
  } catch (error) {
    return formatResponse(res, 500, error.message);
  }
};

export const getRestaurantsController = async (req, res) => {
  try {
    const restaurants = await getAllRestaurants();
    return formatResponse(res, 200, "Restaurants retrieved", restaurants);
  } catch (error) {
    return formatResponse(res, 500, error.message);
  }
};

export const getRestaurantController = async (req, res) => {
  try {
    const { id } = req.params;
    const restaurant = await getRestaurantById(id);
    if (!restaurant) {
      return formatResponse(res, 404, "Restaurant not found");
    }
    return formatResponse(res, 200, "Restaurant retrieved", restaurant);
  } catch (error) {
    return formatResponse(res, 500, error.message);
  }
};

export const updateRestaurantController = async (req, res) => {
  try {
    const { id } = req.params;
    const updated = await updateRestaurant(id, req.body);
    return formatResponse(res, 200, "Restaurant updated", updated);
  } catch (error) {
    return formatResponse(res, 500, error.message);
  }
};

export const deleteRestaurantController = async (req, res) => {
  try {
    const { id } = req.params;
    await deleteRestaurant(id);
    return formatResponse(res, 200, "Restaurant deleted");
  } catch (error) {
    return formatResponse(res, 500, error.message);
  }
};


export const getRestaurantsByTypeController = async (req, res) => {
  try {
    const { type } = req.params;

    // Validate input against enum
    const validTypes = ["LUXURY", "FAST_FOOD", "COFFEE_SHOP"];
    if (!validTypes.includes(type)) {
      return formatResponse(res, 400, "Invalid restaurant type");
    }

    const restaurants = await getRestaurantsByType(type);
    if (!restaurants.length) {
      return formatResponse(res, 404, "No restaurants found for this type");
    }

    return formatResponse(res, 200, "Restaurants retrieved", restaurants);
  } catch (error) {
    return formatResponse(res, 500, error.message);
  }
};