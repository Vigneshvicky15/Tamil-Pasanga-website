import mongoose from "mongoose";

const contactSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true, maxlength: 100 },
  email: { type: String, required: true, trim: true, lowercase: true, maxlength: 160 },
  phone: { type: String, trim: true, maxlength: 20 },
  message: { type: String, required: true, trim: true, maxlength: 1500 }
}, { timestamps: true });

export default mongoose.model("Contact", contactSchema);
