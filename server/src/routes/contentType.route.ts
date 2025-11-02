import { Router } from "express";
import { ContentType } from "../types/enums";

const router = Router();

// Get all available content types
router.get("/", (req, res) => {
  const contentTypes = Object.values(ContentType).map((type) => ({
    value: type,
    label: type
      .split("_")
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
      .join(" "),
  }));

  res.json(contentTypes);
});

export default router;
