import express from 'express';
import authRoutes from './authRoute.js'; 
import profileRoutes from './profileRoute.js'; 
import restaurantRoutes from './restaurantRoute.js'; 
import mealRoutes from './mealRoute.js'; 
import orderRoutes from './orderRoute.js'; 
import reviewRoutes from './reviewRoute.js'; 
import postRoutes from './postRoute.js'; 
import likeRoutes from './likeRoute.js';
import groupRoutes from './groupRoute.js'; 
import groupMemberRoutes from './groupMemberRoute.js'; 
import notificationRoutes from './notificationRoute.js'; 
import chatRoutes from './chatRoute.js'; 
import friendRoutes from './friendRoute.js'; 
import adRoutes from './adRoute.js'; 
import trendyMealRoutes from './trendyMealRoute.js'; 
import mealTagRoutes from './mealTagRoute.js'; 
import storyRoutes from './storyRoute.js'; 
import wishlistRoutes from './wishlistRoute.js'; 








 

const router = express.Router();

router.use('/auth', authRoutes);
router.use('/profile', profileRoutes);
router.use('/res', restaurantRoutes);
router.use('/meal', mealRoutes);
router.use('/order', orderRoutes);
router.use('/review', reviewRoutes);
router.use('/post', postRoutes);
router.use('/like', likeRoutes);
router.use('/group', groupRoutes);
router.use('/groupMem', groupMemberRoutes);
router.use('/message', notificationRoutes);
router.use('/chat', chatRoutes);
router.use('/friends', friendRoutes);
router.use('/ads', adRoutes);
router.use('/trendyMeal', trendyMealRoutes);
router.use('/mealTag', mealTagRoutes);
router.use('/story', storyRoutes);
router.use('/wishlist', wishlistRoutes);










export default router;
