import { NextFunction, Response } from "express";
import { AuthRequest } from "../middleware/auth";
import { User } from "../models/user.model";
import { Product } from "../models/product.model";
import { Book } from "../models/book.model";
import { ExchangeRequest } from "../models/exchangeRequest.model";
import { ContentType, Rarity, UserRole } from "../types/enums";

// Get admin dashboard statistics
export const getDashboardStats = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
) => {
  try {
    // Verify admin role
    const admin = await User.findById(req.user?._id);
    if (!admin || admin.role !== UserRole.ADMIN) {
      return res.status(403).json({ message: "Access denied. Admin only." });
    }

    // Get total counts
    const totalUsers = await User.countDocuments();
    const totalProducts = await Product.countDocuments();
    const totalBooks = await Book.countDocuments(); // Legacy
    const totalExchanges = await ExchangeRequest.countDocuments();

    // Get products by content type
    const productsByType = await Product.aggregate([
      {
        $group: {
          _id: "$contentType",
          count: { $sum: 1 },
        },
      },
    ]);

    // Get products by rarity
    const productsByRarity = await Product.aggregate([
      {
        $group: {
          _id: "$rarity",
          count: { $sum: 1 },
        },
      },
    ]);

    // Get recent users (last 10)
    const recentUsers = await User.find()
      .select("-password")
      .sort({ createdAt: -1 })
      .limit(10);

    // Get recent products (last 10)
    const recentProducts = await Product.find()
      .populate("owner", "name email")
      .sort({ createdAt: -1 })
      .limit(10);

    // Get user role distribution
    const usersByRole = await User.aggregate([
      {
        $group: {
          _id: "$role",
          count: { $sum: 1 },
        },
      },
    ]);

    // Calculate total value of products
    const totalValue = await Product.aggregate([
      {
        $group: {
          _id: null,
          total: { $sum: "$price" },
        },
      },
    ]);

    // Get products by status
    const productsByStatus = await Product.aggregate([
      {
        $group: {
          _id: "$status",
          count: { $sum: 1 },
        },
      },
    ]);

    res.json({
      overview: {
        totalUsers,
        totalProducts,
        totalBooks, // Legacy
        totalExchanges,
        totalValue: totalValue[0]?.total || 0,
      },
      productsByType,
      productsByRarity,
      productsByStatus,
      usersByRole,
      recentUsers,
      recentProducts,
    });
  } catch (error) {
    next(error);
  }
};

// Get all users with pagination
export const getAllUsers = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
) => {
  try {
    // Verify admin role
    const admin = await User.findById(req.user?._id);
    if (!admin || admin.role !== UserRole.ADMIN) {
      return res.status(403).json({ message: "Access denied. Admin only." });
    }

    const { page = 1, limit = 20, search, role } = req.query;

    const filter: any = {};
    if (search) {
      filter.$or = [
        { name: { $regex: search, $options: "i" } },
        { email: { $regex: search, $options: "i" } },
      ];
    }
    if (role) {
      filter.role = role;
    }

    const skip = (parseInt(page as string) - 1) * parseInt(limit as string);

    const users = await User.find(filter)
      .select("-password")
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(parseInt(limit as string));

    const total = await User.countDocuments(filter);

    res.json({
      users,
      pagination: {
        page: parseInt(page as string),
        limit: parseInt(limit as string),
        total,
        pages: Math.ceil(total / parseInt(limit as string)),
      },
    });
  } catch (error) {
    next(error);
  }
};

// Get user details with their products
export const getUserDetails = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
) => {
  try {
    // Verify admin role
    const admin = await User.findById(req.user?._id);
    if (!admin || admin.role !== UserRole.ADMIN) {
      return res.status(403).json({ message: "Access denied. Admin only." });
    }

    const { userId } = req.params;

    const user = await User.findById(userId)
      .select("-password")
      .populate("products")
      .populate("books") // Legacy
      .populate("wishlist");

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    // Get user's exchange requests
    const exchanges = await ExchangeRequest.find({
      $or: [{ requester: userId }, { requestee: userId }],
    })
      .populate("offeredBook requestedBook")
      .populate("requester requestee", "name email");

    res.json({
      user,
      exchanges,
    });
  } catch (error) {
    next(error);
  }
};

// Update user role
export const updateUserRole = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
) => {
  try {
    // Verify admin role
    const admin = await User.findById(req.user?._id);
    if (!admin || admin.role !== UserRole.ADMIN) {
      return res.status(403).json({ message: "Access denied. Admin only." });
    }

    const { userId } = req.params;
    const { role } = req.body;

    if (!Object.values(UserRole).includes(role)) {
      return res.status(400).json({ message: "Invalid role" });
    }

    const user = await User.findByIdAndUpdate(
      userId,
      { role },
      { new: true }
    ).select("-password");

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    res.json(user);
  } catch (error) {
    next(error);
  }
};

// Delete user (admin only)
export const deleteUser = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
) => {
  try {
    // Verify admin role
    const admin = await User.findById(req.user?._id);
    if (!admin || admin.role !== UserRole.ADMIN) {
      return res.status(403).json({ message: "Access denied. Admin only." });
    }

    const { userId } = req.params;

    // Prevent admin from deleting themselves
    if (userId === req.user?._id) {
      return res.status(400).json({ message: "Cannot delete your own account" });
    }

    const user = await User.findById(userId);
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    // Delete user's products
    await Product.deleteMany({ owner: userId });

    // Delete user's books (legacy)
    await Book.deleteMany({ owner: userId });

    // Delete user
    await User.findByIdAndDelete(userId);

    res.json({ message: "User deleted successfully" });
  } catch (error) {
    next(error);
  }
};

// Get all products for admin management
export const getAllProductsAdmin = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
) => {
  try {
    // Verify admin role
    const admin = await User.findById(req.user?._id);
    if (!admin || admin.role !== UserRole.ADMIN) {
      return res.status(403).json({ message: "Access denied. Admin only." });
    }

    const {
      page = 1,
      limit = 20,
      contentType,
      rarity,
      status,
      search,
    } = req.query;

    const filter: any = {};
    if (contentType) filter.contentType = contentType;
    if (rarity) filter.rarity = rarity;
    if (status) filter.status = status;
    if (search) {
      filter.$or = [
        { title: { $regex: search, $options: "i" } },
        { description: { $regex: search, $options: "i" } },
      ];
    }

    const skip = (parseInt(page as string) - 1) * parseInt(limit as string);

    const products = await Product.find(filter)
      .populate("owner", "name email")
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(parseInt(limit as string));

    const total = await Product.countDocuments(filter);

    res.json({
      products,
      pagination: {
        page: parseInt(page as string),
        limit: parseInt(limit as string),
        total,
        pages: Math.ceil(total / parseInt(limit as string)),
      },
    });
  } catch (error) {
    next(error);
  }
};

// Delete any product (admin only)
export const deleteProductAdmin = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
) => {
  try {
    // Verify admin role
    const admin = await User.findById(req.user?._id);
    if (!admin || admin.role !== UserRole.ADMIN) {
      return res.status(403).json({ message: "Access denied. Admin only." });
    }

    const { productId } = req.params;

    const product = await Product.findByIdAndDelete(productId);
    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }

    res.json({ message: "Product deleted successfully" });
  } catch (error) {
    next(error);
  }
};

// Update product status (admin only)
export const updateProductStatus = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
) => {
  try {
    // Verify admin role
    const admin = await User.findById(req.user?._id);
    if (!admin || admin.role !== UserRole.ADMIN) {
      return res.status(403).json({ message: "Access denied. Admin only." });
    }

    const { productId } = req.params;
    const { status } = req.body;

    const product = await Product.findByIdAndUpdate(
      productId,
      { status },
      { new: true }
    ).populate("owner", "name email");

    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }

    res.json(product);
  } catch (error) {
    next(error);
  }
};
