import prisma from "../config/prisma.js";
import { calculateDistance } from "../utils/geoUtils.js";


export const createMeal = async ({ name, calories, price, ingredients, fat, protein, carbs, restaurantId,veggiesPct, duration, persons, size, option,imageUrl }) => {
  return await prisma.meal.create({
    data: {
      name,
      calories,
      price,
      ingredients,
      fat,
      protein,
      carbs,
      restaurantId,
      imageUrl,
      veggiesPct, duration, persons, size, option
    },
  });
};

export const getAllMeals = async () => {
  return await prisma.meal.findMany({
    include: {
      restaurant: true,
    },
  });
};

export const getMealById = async (id) => {
  return await prisma.meal.findUnique({
    where: { id },
    include: {
      restaurant: true,
    },
  });
};

export const updateMeal = async (id, data) => {
  return await prisma.meal.update({
    where: { id },
    data,
  });
};

export const deleteMeal = async (id) => {
  return await prisma.meal.delete({
    where: { id },
  });
};


export const getMealsByLocation = async (userLat, userLon, maxDistance = 10) => {
  const restaurantsWithMeals = await prisma.restaurant.findMany({
    include: {
      meals: true,
    },
  });

  const nearbyRestaurants = restaurantsWithMeals.filter(restaurant => {
    if (!restaurant.latitude || !restaurant.longitude) return false;
    
    const distance = calculateDistance(
      userLat,
      userLon,
      restaurant.latitude,
      restaurant.longitude
    );
    
    restaurant.distance = distance; 
    return distance <= maxDistance;
  });

  const nearbyMeals = nearbyRestaurants.flatMap(restaurant => 
    restaurant.meals.map(meal => ({
      ...meal,
      restaurant: {
        id: restaurant.id,
        name: restaurant.name,
        latitude: restaurant.latitude,
        longitude: restaurant.longitude,
        distance: restaurant.distance,
        type: restaurant.type,
        rating: restaurant.rating,
        imageUrl: restaurant.imageUrl,
      }
    }))
  );

  return nearbyMeals.sort((a, b) => a.restaurant.distance - b.restaurant.distance);
};

export const getMealsByLocationAdvanced = async (userLat, userLon, maxDistance = 10) => {
  return await prisma.$queryRaw`
    SELECT 
      m.*,
      r.name as restaurant_name,
      r.latitude as restaurant_lat,
      r.longitude as restaurant_lon,
      r.type as restaurant_type,
      r.rating as restaurant_rating,
      ST_Distance(
        ST_MakePoint(r.longitude, r.latitude)::geography,
        ST_MakePoint(${userLon}, ${userLat})::geography
      ) / 1000 as distance_km
    FROM "Meal" m
    JOIN "Restaurant" r ON m."restaurantId" = r.id
    WHERE ST_DWithin(
      ST_MakePoint(r.longitude, r.latitude)::geography,
      ST_MakePoint(${userLon}, ${userLat})::geography,
      ${maxDistance * 1000}
    )
    ORDER BY distance_km ASC
  `;
};


// export const getFilteredMeals = async (filters) => {
//   const {
//     type,
//     minCalories,
//     maxCalories,
//     minPrice,
//     maxPrice,
//     restaurantName,
//     tags,
//   } = filters;

//   return await prisma.meal.findMany({
//     where: {
//       ...(type && { type }),
//       ...(restaurantName && {
//         restaurant: { name: { contains: restaurantName, mode: "insensitive" } },
//       }),
//       ...(minCalories && maxCalories && {
//         calories: { gte: Number(minCalories), lte: Number(maxCalories) },
//       }),
//       ...(minPrice && maxPrice && {
//         price: { gte: Number(minPrice), lte: Number(maxPrice) },
//       }),
//       ...(tags && {
//         tags: { some: { name: { in: tags.split(",") } } },
//       }),
//     },
//     include: { restaurant: true, tags: true },
//   });
// };



export const getFilteredMeals = async (filters = {}) => {
  const {
    mealType,
    dietaryPreferences = [],
    minCalories,
    maxCalories,
    minPrice,
    maxPrice,
    restaurantName,
    userLat,
    userLon,
    maxDistance = 10,
    restaurantType,
    tags
  } = filters;

  let whereClause = {};

 if (mealType) {
  whereClause.type = mealType.toUpperCase(); 
}

  if (minCalories !== undefined || maxCalories !== undefined) {
    whereClause.calories = {};
    if (minCalories !== undefined) whereClause.calories.gte = Number(minCalories);
    if (maxCalories !== undefined) whereClause.calories.lte = Number(maxCalories);
  }

  if (minPrice !== undefined || maxPrice !== undefined) {
    whereClause.price = {};
    if (minPrice !== undefined) whereClause.price.gte = Number(minPrice);
    if (maxPrice !== undefined) whereClause.price.lte = Number(maxPrice);
  }

if (restaurantName || restaurantType) {
  whereClause.restaurant = {};
  if (restaurantName) {
    whereClause.restaurant.name = { contains: restaurantName, mode: "insensitive" };
  }
  if (restaurantType) {
    whereClause.restaurant.type = restaurantType;
  }
}


  if (tags) {
    const tagArray = Array.isArray(tags) ? tags : tags.split(",");
    whereClause.tags = {
      some: {
        name: { in: tagArray }
      }
    };
  }

  let meals = await prisma.meal.findMany({
    where: whereClause,
    include: {
      restaurant: {
        select: {
          id: true,
          name: true,
          latitude: true,
          longitude: true,
          type: true,
          rating: true,
          imageUrl: true,
          
        }
      },
      tags: true
    }
  });

  if (userLat && userLon) {
    meals = meals
      .map(meal => {
        if (meal.restaurant?.latitude && meal.restaurant?.longitude) {
          const distance = calculateDistance(
            userLat,
            userLon,
            meal.restaurant.latitude,
            meal.restaurant.longitude
          );
          return { ...meal, distance };
        }
        return null;
      })
      .filter(meal => meal && meal.distance <= maxDistance)
      .sort((a, b) => a.distance - b.distance);
  }

  if (dietaryPreferences.length > 0) {
    meals = meals.filter(meal => {
      return dietaryPreferences.every(pref => {
        const ing = meal.ingredients?.toLowerCase() || "";
        switch (pref) {
          case "No Bread": return !ing.includes("bread");
          case "Low Fat": return meal.fat <= 10;
          case "High Protein": return meal.protein >= 20;
          case "Vegan": return !/(cheese|meat|milk|egg)/.test(ing);
          case "No Sugar": return !ing.includes("sugar");
          case "Gluten Free": return !ing.includes("gluten");
          case "Dairy Free": return !ing.includes("dairy");
          case "Low Carb": return meal.carbs <= 20;
          case "Keto Friendly": return meal.carbs <= 10 && meal.fat >= 15;
          default: return true;
        }
      });
    });
  }

  return meals;
};
