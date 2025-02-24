import express, { Application } from "express";
import mongoose from "mongoose";
import cors from "cors";
import scholarshipRoutes from "./routes/scholarship";
import eventRoutes from "./routes/eventUpdate";
import studentUpdates from "./routes/studentUpdates";

const app: Application = express();
const PORT = 3000;

// ✅ Allow requests from frontend (localhost:5173)
app.use(cors({
  origin: ["http://localhost:5173", "http://localhost:5174"],
  methods: ["GET", "POST", "PUT", "DELETE"],
  credentials: true
}));

app.use(express.json());

// ✅ MongoDB Connection
mongoose.connect("mongodb://127.0.0.1:27017/collegeDB")
  .then(() => console.log("✅ Connected to MongoDB (Database: collegeDB)"))
  .catch(err => console.error("❌ MongoDB connection error:", err));

app.use("/scholarship", scholarshipRoutes);
app.use("/events", eventRoutes);
app.use("/students", studentUpdates); // Register routes

// Serve static files (for accessing PDFs)
app.use("/uploads", express.static("uploads"));

app.listen(PORT, () => {
    console.log(`🚀 Server running on http://localhost:${PORT}`);
});