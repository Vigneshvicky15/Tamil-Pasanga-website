import { validationResult } from "express-validator";
export function validateRequest(req, res, next) { const errors = validationResult(req); if (!errors.isEmpty()) return res.status(400).json({ success: false, message: "Validation failed", errors: errors.array().map((item) => ({ field: item.path, message: item.msg })) }); next(); }
