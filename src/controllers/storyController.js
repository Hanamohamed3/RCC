import {
    createStory,
    deleteStory,
    getAllStories,
    getFriendsStories,
    getStoriesByUserId,
    getStoryById,
    updateStory,
} from "../services/storyService.js";
import {formatResponse} from "../utils/response.js";
import {uploadToSpaces} from "../middlewares/upload.js";

// export const createStoryController = async (req, res) => {
//   try {
//     const errors = validationResult(req);
//     if (!errors.isEmpty()) {
//       return formatResponse(res, 400, "Validation Error", errors.array());
//     }

//     const { content, imageUrl, expiresAt } = req.body;
//     const userId = req.user.id; // from auth middleware

//     const story = await createStory({ content, imageUrl, userId, expiresAt });
//     return formatResponse(res, 201, "Story created", story);
//   } catch (error) {
//     return formatResponse(res, 500, error.message);
//   }
// };


// export const createStoryController = async (req, res) => {
//     try {
//         const { content, userId, expiresAt } = req.body;
//         let imageUrl = null;

//         if (req.file) {
//             imageUrl = await uploadToSpaces(req.file, "stories");
//         }

//         const story = await createStory({
//             content,
//             userId,
//             expiresAt: expiresAt ? new Date(expiresAt) : null,
//             imageUrl,
//         });

//         res.status(201).json({
//             status: "success",
//             data: story,
//         });
//     } catch (error) {
//         console.error("Error creating story:", error);
//         res.status(500).json({ status: "error", message: error.message });
//     }
// };


import fs from "fs";
import path from "path";
import multer from "multer";

// Local upload setup for stories
const storyUploadDir = path.join(process.cwd(), "uploads", "stories");
if (!fs.existsSync(storyUploadDir)) {
  fs.mkdirSync(storyUploadDir, { recursive: true });
}

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, storyUploadDir),
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + "-" + Math.round(Math.random() * 1e9);
    cb(null, uniqueSuffix + path.extname(file.originalname));
  },
});

export const uploadStoryImage = multer({
  storage,
  limits: { fileSize: 5 * 1024 * 1024 }, // 5 MB
  fileFilter: (req, file, cb) => {
    const allowed = /jpeg|jpg|png|gif/;
    const ext = allowed.test(path.extname(file.originalname).toLowerCase());
    const mime = allowed.test(file.mimetype);
    if (ext && mime) cb(null, true);
    else cb(new Error("Only image files are allowed"));
  },
}).single("image");

export const createStoryController = async (req, res) => {
  try {
    const { content, expiresAt } = req.body;
    const userId = req.user.id; // from auth middleware

    let imageUrl = null;

    // If file uploaded locally
    if (req.file) {
      // Local path
      const localPath = `/uploads/stories/${req.file.filename}`;

      // Optional: upload to DigitalOcean Spaces
      try {
        imageUrl = await uploadToSpaces(req.file, "stories");
      } catch (e) {
        console.warn("⚠️ Cloud upload failed, using local path instead.");
        imageUrl = localPath;
      }
    }

    const story = await createStory({
      content,
      userId,
      expiresAt: expiresAt ? new Date(expiresAt) : null,
      imageUrl,
    });

    return formatResponse(res, 201, "Story created successfully", story);
  } catch (error) {
    console.error("Error creating story:", error);
    return formatResponse(res, 500, error.message);
  }
};

export const getStoriesController = async (req, res) => {
  try {
    const currentUserId = req.user.id;
    const stories = await getAllStories(currentUserId);
    return formatResponse(res, 200, "Stories retrieved", stories);
  } catch (error) {
    return formatResponse(res, 500, error.message);
  }
};

export const getStoryController = async (req, res) => {
  try {
    const { id } = req.params;
    const story = await getStoryById(id);
    if (!story) {
      return formatResponse(res, 404, "Story not found");
    }
    return formatResponse(res, 200, "Story retrieved", story);
  } catch (error) {
    return formatResponse(res, 500, error.message);
  }
};

export const updateStoryController = async (req, res) => {
  try {
    const { id } = req.params;
    const updated = await updateStory(id, req.body);
    return formatResponse(res, 200, "Story updated", updated);
  } catch (error) {
    return formatResponse(res, 500, error.message);
  }
};

export const deleteStoryController = async (req, res) => {
  try {
    const { id } = req.params;
    await deleteStory(id);
    return formatResponse(res, 200, "Story deleted");
  } catch (error) {
    return formatResponse(res, 500, error.message);
  }
};



export const getStoriesByUserController = async (req, res) => {
  try {
    const { userId } = req.params;

    const stories = await getStoriesByUserId(userId);

    if (!stories || stories.length === 0) {
      return formatResponse(res, 404, "No active stories found for this user");
    }

    return formatResponse(res, 200, "Stories retrieved", stories);
  } catch (error) {
    return formatResponse(res, 500, error.message);
  }
};


export const getFriendsStoriesController = async (req, res) => {
  try {
    const currentUserId = req.user.id; // from auth middleware
    const stories = await getFriendsStories(currentUserId);

    if (!stories || stories.length === 0) {
      return formatResponse(res, 404, "No active stories found from friends");
    }

    return formatResponse(res, 200, "Friends' stories retrieved", stories);
  } catch (error) {
    console.error(error);
    return formatResponse(res, 500, error.message);
  }
};