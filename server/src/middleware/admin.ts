import { NextFunction, Response } from "express";
import { AuthRequest } from "./auth";
import { User } from "../models/user.model";
import { UserRole } from "../types/enums";

export const adminOnly = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
) => {
  try {
    if (!req.user?._id) {
      return res.status(401).json({ error: "Authentication required" });
    }

    const user = await User.findById(req.user._id);

    if (!user) {
      return res.status(404).json({ error: "User not found" });
    }

    if (user.role !== UserRole.ADMIN) {
      return res.status(403).json({ error: "Access denied. Admin only." });
    }

    next();
  } catch (error) {
    console.log(error);
    res.status(500).json({ error: "Server error" });
  }
};
