import express, { Request, Response } from "express";
import Scholarship from "../models/scholarship";

const router = express.Router();

// Route to add a new scholarship
router.post("/", async (req: Request, res: Response) => {
  try {
    const { domicileState, schemeName, governedBy, link } = req.body;
    const newScholarship = new Scholarship({ domicileState, schemeName, governedBy, link });
    await newScholarship.save();
    res.status(201).json({ message: "Scholarship added successfully", scholarship: newScholarship });
  } catch (error) {
    res.status(500).json({ error: "Error saving scholarship" });
  }
});

// Route to fetch all scholarships
router.get("/", async (_req: Request, res: Response) => {
  try {
    const scholarships = await Scholarship.find();
    res.json(scholarships);
  } catch (error) {
    res.status(500).json({ error: "Error fetching scholarships" });
  }
});

export default router;
