import express, { Application } from "express";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";
import scholarshipRoutes from "./routes/scholarshipRoutes.js";

dotenv.config();

const app: Application = express();

app.use(express.json());
app.use(cors());

const MONGO_URI: string = process.env.MONGO_URI || "mongodb://localhost:27017/collegeDB";

mongoose
  .connect(MONGO_URI)
  .then(() => console.log("✅ MongoDB connected"))
  .catch((err) => console.error("❌ MongoDB connection error:", err));

app.use("/scholarships", scholarshipRoutes);

const PORT: number = Number(process.env.PORT) || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
