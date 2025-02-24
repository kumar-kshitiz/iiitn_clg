import mongoose, { Schema, Document, Model } from "mongoose";

// Define interface for the Scholarship document
interface IScholarship extends Document {
  domicileState: string;
  schemeName: string;
  governedBy: string;
  link: string;
}

// Define Mongoose Schema
const ScholarshipSchema: Schema<IScholarship> = new Schema(
  {
    domicileState: { type: String, required: true },
    schemeName: { type: String, required: true },
    governedBy: { type: String, required: true },
    link: { type: String, required: true },
  },
  { timestamps: true } // Automatically adds createdAt & updatedAt fields
);

// Define and export the model
const ScholarshipModel: Model<IScholarship> = mongoose.model<IScholarship>(
  "Scholarship",
  ScholarshipSchema
);

export default ScholarshipModel;
// export { IScholarship }; // If needed in other parts of the project
