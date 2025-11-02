import { Router } from "express";
import { auth } from "../middleware/auth";
import {
  getAuthenticity,
  updateAuthenticity,
  addAuthenticityDocument,
} from "../controllers/authenticity.controller";
import upload from "../config/multer";

const router = Router();

// Public route
router.get("/:productId", getAuthenticity);

// Protected routes
router.put("/:productId", auth, updateAuthenticity);
router.post("/:productId/document", auth, upload.single("document"), addAuthenticityDocument);

export default router;
