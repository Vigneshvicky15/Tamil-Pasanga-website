import { Router } from "express";
import { body } from "express-validator";
import { createContact, listContacts } from "../controllers/contactController.js";
import { protect, adminOnly } from "../middleware/authMiddleware.js";
import { validateRequest } from "../utils/validateRequest.js";
const router = Router();
router.post("/", [body("name").trim().isLength({ min: 2, max: 100 }), body("email").isEmail().normalizeEmail(), body("message").trim().isLength({ min: 5, max: 1500 })], validateRequest, createContact);
router.get("/", protect, adminOnly, listContacts);
export default router;
