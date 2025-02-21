import express from "express";
import mongoose from "mongoose";
import Scholarship from "../models/scholarship"; // Ensure this model exists

const router = express.Router();

// ✅ Get all scholarships
router.get("/", async (req, res) => {
  try {
    const scholarships = await Scholarship.find();
    res.json(scholarships);
  } catch (error) {
    console.error("Error fetching scholarships:", error);
    res.status(500).json({ message: "Error fetching scholarships", error });
  }
});

// ✅ Add a new scholarship
router.post("/", async (req, res) => {
  try {
    const newScholarship = new Scholarship(req.body);
    await newScholarship.save();
    res.status(201).json(newScholarship);
  } catch (error) {
    console.error("Error adding scholarship:", error);
    res.status(500).json({ message: "Error adding scholarship", error });
  }
});

// ✅ Update a scholarship
router.put("/:id", async (req, res) => {
  try {
    const { id } = req.params;
    console.log("Updating scholarship with ID:", id);
    console.log("Received data:", req.body); // Log request body

    // Validate MongoDB Object ID
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ message: "Invalid scholarship ID" });
    }

    const updatedScholarship = await Scholarship.findByIdAndUpdate(id, req.body, { new: true });

    if (!updatedScholarship) {
      return res.status(404).json({ message: "Scholarship not found" });
    }

    res.json(updatedScholarship);
  } catch (error) {
    console.error("Error updating scholarship:", error);
    res.status(500).json({ message: "Error updating scholarship", error });
  }
});

// ✅ Delete a scholarship
router.delete("/:id", async (req, res) => {
  try {
    const { id } = req.params;

    // Validate MongoDB Object ID
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ message: "Invalid scholarship ID" });
    }

    const deletedScholarship = await Scholarship.findByIdAndDelete(id);

    if (!deletedScholarship) {
      return res.status(404).json({ message: "Scholarship not found" });
    }

    res.json({ message: "Scholarship deleted successfully" });
  } catch (error) {
    console.error("Error deleting scholarship:", error);
    res.status(500).json({ message: "Error deleting scholarship", error });
  }
});

export default router;