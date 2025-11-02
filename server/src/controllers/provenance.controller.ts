import { NextFunction, Request, Response } from "express";
import { AuthRequest } from "../middleware/auth";
import { Provenance } from "../models/provenance.model";
import { Product } from "../models/product.model";
import { User } from "../models/user.model";

// Get provenance history for a product
export const getProvenance = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { productId } = req.params;

    const provenance = await Provenance.findOne({ product: productId }).populate(
      "history.owner",
      "name email avatar"
    );

    if (!provenance) {
      return res.status(404).json({ message: "Provenance record not found" });
    }

    res.json(provenance);
  } catch (error) {
    next(error);
  }
};

// Add provenance entry (when ownership changes)
export const addProvenanceEntry = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
) => {
  try {
    const { productId } = req.params;
    const { acquiredDate, price, notes } = req.body;

    const product = await Product.findById(productId);
    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }

    const user = await User.findById(req.user?._id);
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    let provenance = await Provenance.findOne({ product: productId });

    if (!provenance) {
      provenance = new Provenance({
        product: productId,
        history: [],
      });
    }

    // Mark the last entry as sold
    if (provenance.history.length > 0) {
      const lastEntry = provenance.history[provenance.history.length - 1];
      lastEntry.soldDate = new Date();
      if (price) lastEntry.price = price;
    }

    // Add new entry
    provenance.history.push({
      owner: req.user?._id,
      ownerName: user.name,
      acquiredDate: acquiredDate ? new Date(acquiredDate) : new Date(),
      price,
      notes,
    } as any);

    await provenance.save();

    res.json(provenance);
  } catch (error) {
    next(error);
  }
};
