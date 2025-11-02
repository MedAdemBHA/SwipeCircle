import { Router } from "express";
import { auth } from "../middleware/auth";
import {
  getProvenance,
  addProvenanceEntry,
} from "../controllers/provenance.controller";

const router = Router();

// Public route
router.get("/:productId", getProvenance);

// Protected routes
router.post("/:productId", auth, addProvenanceEntry);

export default router;
