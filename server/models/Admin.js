import mongoose from "mongoose";

const adminSchema = new mongoose.Schema({
  username: { type: String, required: true, unique: true, lowercase: true, trim: true },
  password: { type: String, required: true },
  role: { type: String, enum: ["admin", "manager"], default: "admin" }
}, { timestamps: true });

export default mongoose.model("Admin", adminSchema);
