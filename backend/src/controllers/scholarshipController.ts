import { Request, Response } from "express";
import ScholarshipModel from "../models/ScholarshipModel.js";

// Add a new scholarship
export const addScholarship = async (req: Request, res: Response) => {
  try {
    const { domicileState, schemeName, governedBy, link } = req.body;
    const newScholarship = new ScholarshipModel({ domicileState, schemeName, governedBy, link });
    await newScholarship.save();
    res.status(201).json({ message: "Scholarship added successfully", scholarship: newScholarship });
  } catch (error) {
    res.status(500).json({ error: "Error saving scholarship" });
  }
};

// Fetch all scholarships
export const getAllScholarships = async (_req: Request, res: Response) => {
  try {
    const scholarships = await ScholarshipModel.find();
    res.json(scholarships);
  } catch (error) {
    res.status(500).json({ error: "Error fetching scholarships" });
  }
};
