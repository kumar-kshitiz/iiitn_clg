import express, { Request, Response, Router, RequestHandler } from "express";
import ScholarshipModel from "../models/ScholarshipModel.js";

// Define a type for the request body
interface ScholarshipRequestBody {
  domicileState: string;
  schemeName: string;
  governedBy: string;
  link: string;
}

const router: Router = express.Router();

// 🎯 Create a new scholarship
const createScholarship: RequestHandler<{}, any, ScholarshipRequestBody> = async (req, res) => {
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
  } catch (error) {
    console.error("❌ Error saving scholarship:", error);
    res.status(500).json({ error: "Internal server error" });
    return;
  }
};

// 🎯 Fetch all scholarships
const getScholarships: RequestHandler = async (_req, res) => {
  try {
    const scholarships = await ScholarshipModel.find();
    res.status(200).json(scholarships);
    return;
  } catch (error) {
    console.error("❌ Error fetching scholarships:", error);
    res.status(500).json({ error: "Internal server error" });
    return;
  }
};

router.post("/", createScholarship);
router.get("/", getScholarships);

export default router;
