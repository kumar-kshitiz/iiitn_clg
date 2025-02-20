import express from "express";
import ScholarshipModel from "../models/ScholarshipModel.js";
const router = express.Router();
// 🎯 Create a new scholarship
const createScholarship = async (req, res) => {
    try {
        const { domicileState, schemeName, governedBy, link } = req.body;
        // 🔍 Validate request body
        if (!domicileState || !schemeName || !governedBy || !link) {
            res.status(400).json({ error: "All fields are required" });
            return; // Ensure we exit without returning a Response value
        }
        const newScholarship = new ScholarshipModel({
            domicileState,
            schemeName,
            governedBy,
            link,
        });
        await newScholarship.save();
        res.status(201).json({
            message: "✅ Scholarship added successfully",
            scholarship: newScholarship,
        });
        return; // Explicitly return nothing (undefined)
    }
    catch (error) {
        console.error("❌ Error saving scholarship:", error);
        res.status(500).json({ error: "Internal server error" });
        return;
    }
};
// 🎯 Fetch all scholarships
const getScholarships = async (_req, res) => {
    try {
        const scholarships = await ScholarshipModel.find();
        res.status(200).json(scholarships);
        return;
    }
    catch (error) {
        console.error("❌ Error fetching scholarships:", error);
        res.status(500).json({ error: "Internal server error" });
        return;
    }
};
router.post("/", createScholarship);
router.get("/", getScholarships);
export default router;
