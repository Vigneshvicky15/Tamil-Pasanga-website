import mongoose from "mongoose";

const enquirySchema = new mongoose.Schema({
  enquiryId: { type: String, unique: true, index: true },
  name: { type: String, required: true, trim: true, maxlength: 100 },
  phone: { type: String, required: true, trim: true, maxlength: 20 },
  email: { type: String, required: true, trim: true, lowercase: true, maxlength: 160 },
  fromLocation: { type: String, required: true, trim: true, maxlength: 160 },
  toLocation: { type: String, required: true, trim: true, maxlength: 160 },
  movingDate: { type: String, required: true },
  serviceType: { type: String, required: true, trim: true, maxlength: 60 },
  message: { type: String, trim: true, maxlength: 1000 },
  status: { type: String, enum: ["Pending", "Contacted", "Quoted", "Confirmed", "Completed", "Cancelled"], default: "Pending" }
}, { timestamps: true });

export default mongoose.model("Enquiry", enquirySchema);
