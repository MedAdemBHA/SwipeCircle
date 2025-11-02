import { Response, NextFunction } from "express";
import { AuthRequest } from "../middleware/auth";
import { ExchangeRequest, ExchangeStatus } from "../models/exchangeRequest.model";
import { Product } from "../models/product.model";
import { User } from "../models/user.model";

// Create exchange request
export const createExchangeRequest = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
) => {
  try {
    const { offeredProductId, requestedProductId, message } = req.body;

    if (!offeredProductId || !requestedProductId) {
      return res.status(400).json({ error: "Both products are required" });
    }

    // Check if products exist
    const offeredProduct = await Product.findById(offeredProductId);
    const requestedProduct = await Product.findById(requestedProductId);

    if (!offeredProduct || !requestedProduct) {
      return res.status(404).json({ error: "Product not found" });
    }

    // Check if requester owns the offered product
    if (offeredProduct.owner.toString() !== req.user?._id) {
      return res.status(403).json({ error: "You don't own the offered product" });
    }

    // Check if requested product is available for exchange
    if (!requestedProduct.availableForExchange) {
      return res.status(400).json({ error: "Requested product is not available for exchange" });
    }

    // Check if trying to exchange with yourself
    if (requestedProduct.owner.toString() === req.user?._id) {
      return res.status(400).json({ error: "Cannot exchange with yourself" });
    }

    // Check if there's already a pending request for these products
    const existingRequest = await ExchangeRequest.findOne({
      requester: req.user?._id,
      requestedProduct: requestedProductId,
      status: ExchangeStatus.PENDING,
    });

    if (existingRequest) {
      return res.status(400).json({ error: "You already have a pending request for this product" });
    }

    // Create exchange request
    const exchangeRequest = new ExchangeRequest({
      requester: req.user?._id,
      requestee: requestedProduct.owner,
      offeredProduct: offeredProductId,
      requestedProduct: requestedProductId,
      message,
      status: ExchangeStatus.PENDING,
    });

    await exchangeRequest.save();

    // Populate the response
    await exchangeRequest.populate([
      { path: "requester", select: "name email avatar" },
      { path: "requestee", select: "name email avatar" },
      { path: "offeredProduct", select: "title images category contentType rarity condition" },
      { path: "requestedProduct", select: "title images category contentType rarity condition" },
    ]);

    res.status(201).json(exchangeRequest);
  } catch (error) {
    next(error);
  }
};

// Get user's sent exchange requests
export const getSentRequests = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
) => {
  try {
    const requests = await ExchangeRequest.find({ requester: req.user?._id })
      .populate("requestee", "name email avatar")
      .populate("offeredProduct", "title images category contentType rarity condition")
      .populate("requestedProduct", "title images category contentType rarity condition")
      .sort({ createdAt: -1 });

    res.json(requests);
  } catch (error) {
    next(error);
  }
};

// Get user's received exchange requests
export const getReceivedRequests = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
) => {
  try {
    const requests = await ExchangeRequest.find({ requestee: req.user?._id })
      .populate("requester", "name email avatar")
      .populate("offeredProduct", "title images category contentType rarity condition")
      .populate("requestedProduct", "title images category contentType rarity condition")
      .sort({ createdAt: -1 });

    res.json(requests);
  } catch (error) {
    next(error);
  }
};

// Accept exchange request
export const acceptExchangeRequest = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
) => {
  try {
    const { id } = req.params;

    const exchangeRequest = await ExchangeRequest.findById(id);

    if (!exchangeRequest) {
      return res.status(404).json({ error: "Exchange request not found" });
    }

    // Check if user is the requestee
    if (exchangeRequest.requestee.toString() !== req.user?._id) {
      return res.status(403).json({ error: "Not authorized" });
    }

    // Check if request is pending
    if (exchangeRequest.status !== ExchangeStatus.PENDING) {
      return res.status(400).json({ error: "Request is not pending" });
    }

    // Update status
    exchangeRequest.status = ExchangeStatus.ACCEPTED;
    await exchangeRequest.save();

    // Populate the response
    await exchangeRequest.populate([
      { path: "requester", select: "name email avatar" },
      { path: "requestee", select: "name email avatar" },
      { path: "offeredProduct", select: "title images category contentType rarity condition" },
      { path: "requestedProduct", select: "title images category contentType rarity condition" },
    ]);

    res.json(exchangeRequest);
  } catch (error) {
    next(error);
  }
};

// Reject exchange request
export const rejectExchangeRequest = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
) => {
  try {
    const { id } = req.params;

    const exchangeRequest = await ExchangeRequest.findById(id);

    if (!exchangeRequest) {
      return res.status(404).json({ error: "Exchange request not found" });
    }

    // Check if user is the requestee
    if (exchangeRequest.requestee.toString() !== req.user?._id) {
      return res.status(403).json({ error: "Not authorized" });
    }

    // Check if request is pending
    if (exchangeRequest.status !== ExchangeStatus.PENDING) {
      return res.status(400).json({ error: "Request is not pending" });
    }

    // Update status
    exchangeRequest.status = ExchangeStatus.REJECTED;
    await exchangeRequest.save();

    // Populate the response
    await exchangeRequest.populate([
      { path: "requester", select: "name email avatar" },
      { path: "requestee", select: "name email avatar" },
      { path: "offeredProduct", select: "title images category contentType rarity condition" },
      { path: "requestedProduct", select: "title images category contentType rarity condition" },
    ]);

    res.json(exchangeRequest);
  } catch (error) {
    next(error);
  }
};

// Cancel exchange request
export const cancelExchangeRequest = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
) => {
  try {
    const { id } = req.params;

    const exchangeRequest = await ExchangeRequest.findById(id);

    if (!exchangeRequest) {
      return res.status(404).json({ error: "Exchange request not found" });
    }

    // Check if user is the requester
    if (exchangeRequest.requester.toString() !== req.user?._id) {
      return res.status(403).json({ error: "Not authorized" });
    }

    // Check if request is pending
    if (exchangeRequest.status !== ExchangeStatus.PENDING) {
      return res.status(400).json({ error: "Request is not pending" });
    }

    // Update status
    exchangeRequest.status = ExchangeStatus.CANCELLED;
    await exchangeRequest.save();

    res.json(exchangeRequest);
  } catch (error) {
    next(error);
  }
};
