import mongoose from "mongoose";

const StudentUploadSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String, required: true },
  filePath: { type: String, required: true }, // Path to the uploaded PDF
  uploadedAt: { type: Date, default: Date.now },
});

export default mongoose.model("StudentUpload", StudentUploadSchema);
