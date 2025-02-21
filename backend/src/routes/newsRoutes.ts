import express, { Request, Response, Router, RequestHandler } from "express";
import multer from "multer";
import fs from "fs";
import path from "path";
import NewsModel from "../models/NewsModel.js";

interface NewsRequestBody {
  heading: string;
  content: string;
}

// 📌 Set up Multer for image uploads
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/"); // Save images in the "uploads" folder
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + path.extname(file.originalname)); // Unique filename
  },
});

// ✅ Multer file filter (accepts only images)
const fileFilter = (req: Request, file: Express.Multer.File, cb: multer.FileFilterCallback) => {
  const allowedTypes = ["image/jpeg", "image/jpg", "image/png"];
  if (allowedTypes.includes(file.mimetype)) {
    cb(null, true);
  } else {
    cb(new Error("Only JPEG, JPG, and PNG images are allowed"));
  }
};

const upload = multer({ storage, fileFilter });

const router: Router = express.Router();

// 🎯 Create a news entry (with image upload)
const createNews: RequestHandler<{}, any, NewsRequestBody> = async (req, res) => {
  try {
    const { heading, content } = req.body;
    const image = req.file ? req.file.filename : null;

    if (!heading || !content || !image) {
      return res.status(400).json({ error: "All fields are required (image, heading, content)" });
    }

    const newNews = new NewsModel({ heading, content, image });
    await newNews.save();

    res.status(201).json({ message: "✅ News added successfully", news: newNews });
  } catch (error) {
    console.error("❌ Error saving news:", error);
    res.status(500).json({ error: "Internal server error" });
  }
};

// 🎯 Fetch all news entries
const getNews: RequestHandler = async (_req, res) => {
  try {
    const newsList = await NewsModel.find();
    res.status(200).json(newsList);
  } catch (error) {
    console.error("❌ Error fetching news:", error);
    res.status(500).json({ error: "Internal server error" });
  }
};

// 🎯 Delete a news entry (and remove image file)
const deleteNews: RequestHandler<{ id: string }> = async (req, res) => {
  try {
    const { id } = req.params;
    const newsItem = await NewsModel.findById(id);

    if (!newsItem) return res.status(404).json({ error: "News not found" });

    // Remove image file from the server
    const imagePath = path.join("uploads", newsItem.image);
    if (fs.existsSync(imagePath)) {
      fs.unlinkSync(imagePath);
    }

    await NewsModel.findByIdAndDelete(id);
    res.status(200).json({ message: "🗑️ News deleted successfully" });
  } catch (error) {
    console.error("❌ Error deleting news:", error);
    res.status(500).json({ error: "Internal server error" });
  }
};

// 📌 Routes
router.post("/", upload.single("image"), createNews);
router.get("/", getNews);
router.delete("/:id", deleteNews);

export default router;
