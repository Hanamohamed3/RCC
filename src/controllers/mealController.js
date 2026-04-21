import { validationResult } from "express-validator";
import {createMeal,getAllMeals,getMealById,updateMeal,deleteMeal,getMealsByLocation, getFilteredMeals,} from "../services/mealService.js";
import { formatResponse } from "../utils/response.js";
import fs from "fs";
import path from "path";
import multer from "multer";

import { uploadToSpaces } from "../middlewares/upload.js"; 

const uploadDir = path.join(process.cwd(), "uploads", "meals");
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir, { recursive: true });
}

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, uploadDir),
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + "-" + Math.round(Math.random() * 1e9);
    cb(null, uniqueSuffix + path.extname(file.originalname));
  },
});

export const uploadMealImage = multer({
  storage,
  fileFilter: (req, file, cb) => {
    const allowed = /jpeg|jpg|png|gif/;
    const extname = allowed.test(path.extname(file.originalname).toLowerCase());
    const mimetype = allowed.test(file.mimetype);
    if (mimetype && extname) cb(null, true);
    else cb(new Error("Only image files are allowed"));
  },
  limits: { fileSize: 5 * 1024 * 1024 },
});

export const createMealController = async (req, res) => {
  try {
    const {
      name,
      calories,
      price,
      ingredients,
      fat,
      protein,
      carbs,
      restaurantId,
      veggiesPct,
      duration,
      persons,
      size,
      option,
    } = req.body;

    if (!name || !price || !calories || !restaurantId) {
      return formatResponse(res, 400, "Missing required fields (name, price, calories, restaurantId)");
    }

    if (!req.file) {
      return formatResponse(res, 400, "Image file is required");
    }

    let imageUrl = null;
    const localPath = `/uploads/meals/${req.file.filename}`;
    try {
      imageUrl = await uploadToSpaces(req.file, "meals");
    } catch (e) {
      console.warn("⚠️ Cloud upload failed, using local path instead.");
      imageUrl = localPath;
    }

    const meal = await createMeal({
      name,
      calories: Number(calories),
      price: Number(price),
      ingredients,
      fat: fat ? Number(fat) : null,
      protein: protein ? Number(protein) : null,
      carbs: carbs ? Number(carbs) : null,
      restaurantId,
      veggiesPct: veggiesPct ? Number(veggiesPct) : null,
      duration: duration ? Number(duration) : null,
      persons: persons ? Number(persons) : null,
      size,
      option,
      imageUrl,
    });

    return formatResponse(res, 201, "Meal created successfully", meal);
  } catch (error) {
    console.error("Error creating meal:", error);
    if (req.file) {
      fs.unlink(req.file.path, (err) =>
        err ? console.error("Error deleting uploaded file:", err) : null
      );
    }
    return formatResponse(res, 500, error.message);
  }
};

export const getMealsController = async (req, res) => {
  try {
    const meals = await getAllMeals();
    return formatResponse(res, 200, "Meals retrieved", meals);
  } catch (error) {
    return formatResponse(res, 500, error.message);
  }
};

export const getMealController = async (req, res) => {
  try {
    const { id } = req.params;
    const meal = await getMealById(id);
    if (!meal) {
      return formatResponse(res, 404, "Meal not found");
    }
    return formatResponse(res, 200, "Meal retrieved", meal);
  } catch (error) {
    return formatResponse(res, 500, error.message);
  }
};

export const updateMealController = async (req, res) => {
  try {
    const { id } = req.params;
    const updated = await updateMeal(id, req.body);
    return formatResponse(res, 200, "Meal updated", updated);
  } catch (error) {
    return formatResponse(res, 500, error.message);
  }
};

export const deleteMealController = async (req, res) => {
  try {
    const { id } = req.params;
    await deleteMeal(id);
    return formatResponse(res, 200, "Meal deleted");
  } catch (error) {
    return formatResponse(res, 500, error.message);
  }
};



export const getMealsByLocationController = async (req, res) => {
  try {
    const { lat, lon, maxDistance = 10 } = req.query;
    
    if (!lat || !lon) {
      return formatResponse(res, 400, "Latitude and longitude are required");
    }

    const userLat = parseFloat(lat);
    const userLon = parseFloat(lon);
    const distance = parseFloat(maxDistance);

    if (isNaN(userLat) || isNaN(userLon) || isNaN(distance)) {
      return formatResponse(res, 400, "Invalid coordinates or distance");
    }
    const meals = await getMealsByLocation(userLat, userLon, distance);

    return formatResponse(res, 200, "Nearby meals retrieved", meals);
  } catch (error) {
    return formatResponse(res, 500, error.message);
  }
};

// export const getFilteredMealsController = async (req, res) => {
//   try {
//     const meals = await getFilteredMeals(req.query);
//     return formatResponse(res, 200, "Filtered meals retrieved", meals);
//   } catch (error) {
//     return formatResponse(res, 500, error.message);
//   }
// };


export const getFilteredMealsController = async (req, res) => {
  try {
    const {
      mealType,
      dietaryPreferences,
      minCalories,
      maxCalories,
      minPrice,
      maxPrice,
      restaurantName,
      lat,
      lon,
      maxDistance = 10,
      restaurantType
    } = req.query;

    let dietaryPrefsArray = [];
    if (dietaryPreferences) {
      dietaryPrefsArray = Array.isArray(dietaryPreferences) 
        ? dietaryPreferences 
        : dietaryPreferences.split(',');
    }

    const filters = {
      mealType,
      dietaryPreferences: dietaryPrefsArray,
      minCalories: minCalories ? parseInt(minCalories) : undefined,
      maxCalories: maxCalories ? parseInt(maxCalories) : undefined,
      minPrice: minPrice ? parseInt(minPrice) : undefined,
      maxPrice: maxPrice ? parseInt(maxPrice) : undefined,
      restaurantName,
      restaurantType,
      userLat: lat ? parseFloat(lat) : undefined,
      userLon: lon ? parseFloat(lon) : undefined,
      maxDistance: maxDistance ? parseFloat(maxDistance) : 10
    };

    const meals = await getFilteredMeals(filters);
    
    return formatResponse(res, 200, "Filtered meals retrieved", meals);
  } catch (error) {
    console.error('Filter error:', error);
    return formatResponse(res, 500, error.message);
  }
};