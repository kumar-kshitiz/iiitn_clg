import fs from "fs";
import express from "express";
import multer from "multer";
import path from "path";
import StudentUpload from "../models/studentUpdates"; // Create this model

const router = express.Router();

// Set up storage for uploaded files
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/"); // Files will be saved in 'uploads' folder
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + path.extname(file.originalname)); // Unique filename
  },
});

// File filter to allow only PDFs
const fileFilter = (req: any, file: Express.Multer.File, cb: any) => {
  if (file.mimetype === "application/pdf") {
    cb(null, true);
  } else {
    cb(new Error("Only PDFs are allowed!"), false);
  }
};

// Upload middleware
const upload = multer({ storage, fileFilter });

// Route to handle file upload
router.post("/upload", upload.single("file"), async (req, res) => {
  try {
    const { title, description } = req.body;
    const file = req.file;

    const newUpload = new StudentUpload({
      title,
      description,
      filePath: file.path,
    });

    await newUpload.save();
    res.status(201).json({ message: "File uploaded successfully!", data: newUpload });
  } catch (error) {
    res.status(500).json({ error: "Server error" });
  }
});

// Route to fetch uploaded files
router.get("/uploads", async (req, res) => {
  try {
    const uploads = await StudentUpload.find();
    res.status(200).json(uploads);
  } catch (error) {
    res.status(500).json({ error: "Server error" });
  }
});

// 📌 Route: Delete an Uploaded Document
router.delete("/uploads/:id", async (req, res) => {
    try {
      const { id } = req.params;
  
      // Find the document
      const document = await StudentUpload.findById(id);
      
      // Delete file from the filesystem (Check if file exists before deleting)
      const filePath = path.join(__dirname, "..", document.filePath);
      if (fs.existsSync(filePath)) {
        fs.unlinkSync(filePath);
      }
  
      // Delete from database
      await StudentUpload.findByIdAndDelete(id);
  
      res.json({ message: "Document deleted successfully" });
    } catch (error) {
      console.error("Error deleting document:", error);
      res.status(500).json({ error: "Internal Server Error" });
    }
  });
  

export default router;
