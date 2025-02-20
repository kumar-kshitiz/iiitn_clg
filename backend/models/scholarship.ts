import mongoose, { Schema, Document } from "mongoose";

interface IScholarship extends Document {
  domicileState: string;
  schemeName: string;
  governedBy: string;
  link: string;
}

const ScholarshipSchema: Schema = new Schema({
  domicileState: { type: String, required: true },
  schemeName: { type: String, required: true },
  governedBy: { type: String, required: true },
  link: { type: String, required: true }
});

export default mongoose.model<IScholarship>("Scholarship", ScholarshipSchema);
