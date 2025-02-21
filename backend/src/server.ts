import express, { Application } from "express";
import mongoose, { ConnectOptions } from "mongoose";
import cors from "cors";

import scholarshipRoutes from "../routes/scholarship";

const app: Application = express();

app.use(express.json());
app.use(cors());

mongoose
  .connect("mongodb://localhost:27017/collegeDB", {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  } as ConnectOptions) // Properly typecast
  .then(() => console.log("MongoDB connected"))
  .catch((err) => console.error("MongoDB connection error:", err));

app.use("/scholarships", scholarshipRoutes);
app.use("/uploads", express.static("uploads"));


const PORT: number = 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
