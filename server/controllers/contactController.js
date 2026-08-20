import Contact from "../models/Contact.js";

export async function createContact(req, res) { const contact = await Contact.create(req.body); res.status(201).json({ success: true, message: "Message sent successfully", data: contact }); }
export async function listContacts(req, res) { res.json({ success: true, data: await Contact.find().sort({ createdAt: -1 }).limit(500) }); }
