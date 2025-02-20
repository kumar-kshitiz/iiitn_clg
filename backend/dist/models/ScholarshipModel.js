import mongoose, { Schema } from "mongoose";
// Define Mongoose Schema
const ScholarshipSchema = new Schema({
    domicileState: { type: String, required: true },
    schemeName: { type: String, required: true },
    governedBy: { type: String, required: true },
    link: { type: String, required: true },
}, { timestamps: true } // Automatically adds createdAt & updatedAt fields
);
// Define and export the model
const ScholarshipModel = mongoose.model("Scholarship", ScholarshipSchema);
export default ScholarshipModel;
