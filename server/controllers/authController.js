import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import Admin from "../models/Admin.js";

function tokenFor(admin) { return jwt.sign({ id: admin._id, username: admin.username, role: admin.role }, process.env.JWT_SECRET, { expiresIn: "8h" }); }

export async function login(req, res) {
  const { username, password } = req.body;
  const normalizedUsername = username?.trim().toLowerCase();
  const admin = await Admin.findOne({ username: normalizedUsername });
  if (!admin || !(await bcrypt.compare(password || "", admin.password))) return res.status(401).json({ success: false, message: "Invalid credentials" });
  res.json({ success: true, message: "Login successful", data: { token: tokenFor(admin), user: { username: admin.username, role: admin.role } } });
}

export async function me(req, res) { res.json({ success: true, data: { user: req.user } }); }

export async function ensureAdmin() {
  if (!process.env.ADMIN_USERNAME || !process.env.ADMIN_PASSWORD) return;
  const password = await bcrypt.hash(process.env.ADMIN_PASSWORD, 12);
  const admin = await Admin.findOne({ role: "admin" });
  if (admin) {
    admin.username = process.env.ADMIN_USERNAME;
    admin.password = password;
    await admin.save();
    return;
  }
  await Admin.create({ username: process.env.ADMIN_USERNAME, password, role: "admin" });
}
