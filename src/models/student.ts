import mongoose, { Document, Schema } from "mongoose";

interface IStudent extends Document {
  fullName: string;
  age: string;
  email: string;
  enrolledClass: string;
}

const studentSchema: Schema<IStudent> = new Schema({
  fullName: { type: String, required: true },
  age: { type: String, required: true },
  email: { type: String, required: true },
  enrolledClass: { type: String, required: true },
});

// the auto-derived collection name
export const studentModel = mongoose.model<IStudent>("student", studentSchema);
