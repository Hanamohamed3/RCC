// import multer from "multer";
// import { PutObjectCommand } from "@aws-sdk/client-s3";
// import { s3 } from "../utils/spaces.js";

// // Use memory storage (file kept in RAM instead of saving to disk)
// const storage = multer.memoryStorage();
// const upload = multer({ storage });

// // Function to upload file buffer directly to Spaces
// export const uploadToSpaces = async (file, folder = "uploads") => {
//     if (!file) return null;

//     const uniqueSuffix = Date.now() + "-" + Math.round(Math.random() * 1e9);
//     const fileName = uniqueSuffix + "-" + file.originalname;
//     const key = `${folder}/${fileName}`;

//     const uploadParams = {
//         Bucket: process.env.SPACES_NAME,
//         Key: key,
//         Body: file.buffer, // directly use buffer from multer
//         ACL: "public-read", // or "private" if you don't want public access
//         ContentType: file.mimetype,
//     };

//     await s3.send(new PutObjectCommand(uploadParams));

//     const baseUrl = process.env.SPACES_ENDPOINT.replace(
//         "https://",
//         `https://${process.env.SPACES_NAME}.`
// );

//     return `${baseUrl}/${key}`;
// };

// export default upload;


import multer from "multer";
import { PutObjectCommand } from "@aws-sdk/client-s3";
import { s3 } from "../utils/spaces.js";

// ✅ 1. Use memory storage (no files written to disk)
const storage = multer.memoryStorage();

export const upload = multer({
  storage,
  fileFilter: (req, file, cb) => {
    const allowed = /jpeg|jpg|png|gif/;
    const extname = allowed.test(file.originalname.toLowerCase());
    const mimetype = allowed.test(file.mimetype);
    if (mimetype && extname) cb(null, true);
    else cb(new Error("Only image files (jpg, jpeg, png, gif) are allowed"));
  },
  limits: { fileSize: 5 * 1024 * 1024 }, // 5MB max
});

// ✅ 2. Upload file buffer directly to DigitalOcean Spaces
export const uploadToSpaces = async (file, folder = "uploads") => {
  if (!file) throw new Error("No file provided");

  const uniqueSuffix = Date.now() + "-" + Math.round(Math.random() * 1e9);
  const fileName = `${uniqueSuffix}-${file.originalname.replace(/\s+/g, "_")}`;
  const key = `${folder}/${fileName}`;

  const uploadParams = {
    Bucket: process.env.SPACES_NAME,
    Key: key,
    Body: file.buffer, // ✅ directly from multer memory
    ACL: "public-read", // or "private"
    ContentType: file.mimetype,
  };

  try {
    await s3.send(new PutObjectCommand(uploadParams));

    // ✅ 3. Generate public URL
    const baseUrl = process.env.SPACES_ENDPOINT.replace(
      "https://",
      `https://${process.env.SPACES_NAME}.`
    );

    return `${baseUrl}/${key}`;
  } catch (err) {
    console.error("❌ Upload to Spaces failed:", err);
    throw new Error("Failed to upload file to DigitalOcean Spaces");
  }
};
