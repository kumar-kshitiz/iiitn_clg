import mongoose from "mongoose";

const NewsSchema = new mongoose.Schema({
  heading: { type: String, required: true },
  content: { type: String, required: true },
  image: { type: String, required: true }, // Store image filename
  createdAt: { type: Date, default: Date.now },
});

export default mongoose.model("News", NewsSchema);
