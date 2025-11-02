import { NextFunction, Request, Response } from "express";
import { AuthRequest } from "../middleware/auth";
import { Authenticity } from "../models/authenticity.model";
import { Product } from "../models/product.model";
import { AuthenticityStatus } from "../types/enums";

// Get authenticity info for a product
export const getAuthenticity = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { productId } = req.params;

    const authenticity = await Authenticity.findOne({ product: productId });

    if (!authenticity) {
      return res.status(404).json({ message: "Authenticity record not found" });
    }

    res.json(authenticity);
  } catch (error) {
    next(error);
  }
};

// Update authenticity status (owner or admin)
export const updateAuthenticity = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
) => {
  try {
    const { productId } = req.params;
    const {
      status,
      certificateUrl,
      certificateNumber,
      verifiedBy,
      verificationDate,
      notes,
      documents,
    } = req.body;

    const product = await Product.findById(productId);
    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }

    // Check if user is owner
    if (product.owner.toString() !== req.user?._id) {
      return res.status(403).json({ message: "Not authorized" });
    }

    let authenticity = await Authenticity.findOne({ product: productId });

    if (!authenticity) {
      authenticity = new Authenticity({ product: productId });
    }

    if (status) authenticity.status = status;
    if (certificateUrl) authenticity.certificateUrl = certificateUrl;
    if (certificateNumber) authenticity.certificateNumber = certificateNumber;
    if (verifiedBy) authenticity.verifiedBy = verifiedBy;
    if (verificationDate) authenticity.verificationDate = new Date(verificationDate);
    if (notes) authenticity.notes = notes;
    if (documents) authenticity.documents = documents;

    await authenticity.save();

    res.json(authenticity);
  } catch (error) {
    next(error);
  }
};

// Add document to authenticity
export const addAuthenticityDocument = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
) => {
  try {
    const { productId } = req.params;

    const product = await Product.findById(productId);
    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }

    if (product.owner.toString() !== req.user?._id) {
      return res.status(403).json({ message: "Not authorized" });
    }

    const documentUrl = req.file?.path;
    if (!documentUrl) {
      return res.status(400).json({ message: "Document file is required" });
    }

    let authenticity = await Authenticity.findOne({ product: productId });

    if (!authenticity) {
      authenticity = new Authenticity({ product: productId });
    }

    authenticity.documents.push(documentUrl);
    await authenticity.save();

    res.json(authenticity);
  } catch (error) {
    next(error);
  }
};
