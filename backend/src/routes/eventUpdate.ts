import express from "express";
import Event from "../models/eventUpdate";

const router = express.Router();

// ✅ GET all events
router.get("/", async (req, res) => {
  try {
    const events = await Event.find().sort({ date: 1 });
    res.json(events);
  } catch (error) {
    res.status(500).json({ message: "Server error", error });
  }
});

// ✅ POST - Create a new event
router.post("/", async (req, res) => {
  try {
    const { title, date, location, description } = req.body;

    const newEvent = new Event({ title, date, location, description });
    await newEvent.save();
    res.status(201).json({ message: "Event created successfully", newEvent });
  } catch (error) {
    res.status(500).json({ message: "Server error", error });
  }
});

// ✅ DELETE - Remove an event by ID
router.delete("/:id", async (req, res) => {
  try {
    const deletedEvent = await Event.findByIdAndDelete(req.params.id);
    // if (!deletedEvent) return res.status(404).json({ message: "Event not found" });

    res.json({ message: "Event deleted successfully", deletedEvent });
  } catch (error) {
    res.status(500).json({ message: "Server error", error });
  }
});

export default router;
