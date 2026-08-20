import crypto from "node:crypto";
import Enquiry from "../models/Enquiry.js";
import { sendEnquiryNotification } from "../utils/emailService.js";

export async function createEnquiry(req, res) {
  const data = { ...req.body, enquiryId: `TP-${new Date().getFullYear()}-${crypto.randomBytes(3).toString("hex").toUpperCase()}`, fromLocation: req.body.fromLocation || req.body.fromArea, toLocation: req.body.toLocation || req.body.toArea, movingDate: req.body.movingDate || req.body.moveDate, serviceType: req.body.serviceType || req.body.houseSize };
  const enquiry = await Enquiry.create(data);
  sendEnquiryNotification(enquiry.toObject()).catch((error) => console.error("Email notification failed:", error.message));
  res.status(201).json({ success: true, message: "Enquiry submitted successfully", data: enquiry });
}

export async function listEnquiries(req, res) {
  const { status, search, from, to } = req.query;
  const filter = {};
  if (status) filter.status = status;
  if (search) filter.$or = [{ name: new RegExp(search, "i") }, { phone: new RegExp(search, "i") }, { enquiryId: new RegExp(search, "i") }];
  if (from || to) filter.createdAt = { ...(from && { $gte: new Date(from) }), ...(to && { $lte: new Date(`${to}T23:59:59.999Z`) }) };
  const enquiries = await Enquiry.find(filter).sort({ createdAt: -1 }).limit(500);
  const counts = await Enquiry.aggregate([{ $group: { _id: "$status", count: { $sum: 1 } } }]);
  res.json({ success: true, data: { enquiries, counts } });
}

export async function getEnquiry(req, res) { const item = await Enquiry.findById(req.params.id); if (!item) return res.status(404).json({ success: false, message: "Enquiry not found" }); res.json({ success: true, data: item }); }
export async function updateEnquiry(req, res) { const item = await Enquiry.findByIdAndUpdate(req.params.id, { status: req.body.status }, { new: true, runValidators: true }); if (!item) return res.status(404).json({ success: false, message: "Enquiry not found" }); res.json({ success: true, message: "Enquiry updated", data: item }); }
export async function deleteEnquiry(req, res) { const item = await Enquiry.findByIdAndDelete(req.params.id); if (!item) return res.status(404).json({ success: false, message: "Enquiry not found" }); res.json({ success: true, message: "Enquiry deleted" }); }
