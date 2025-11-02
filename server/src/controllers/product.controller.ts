import { NextFunction, Request, Response } from "express";
import { AuthRequest } from "../middleware/auth";
import { Product } from "../models/product.model";
import { User } from "../models/user.model";
import { Authenticity } from "../models/authenticity.model";
import { Provenance } from "../models/provenance.model";
import { ContentType, Rarity, Condition, ProductStatus } from "../types/enums";
import { deleteImage } from "../config/cloudinary";
import mongoose from "mongoose";

// Create a new product
export const createProduct = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
) => {
  try {
    const { title, description, category, contentType, rarity, condition, metadata, availableForExchange } = req.body;
    
    // Handle multiple images from multer
    const images: string[] = [];
    if (req.files && Array.isArray(req.files)) {
      images.push(...req.files.map((file: any) => file.path));
    } else if (req.file) {
      images.push(req.file.path);
    }

    if (images.length === 0) {
      return res.status(400).json({ error: "At least one image is required" });
    }

    if (!title || !description || !category || !contentType || !condition || !metadata) {
      return res.status(400).json({ error: "All required fields must be provided" });
    }

    const user = await User.findById(req.user?._id);
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    // Parse metadata if it's a string
    const parsedMetadata = typeof metadata === 'string' ? JSON.parse(metadata) : metadata;

    const product = new Product({
      title,
      description,
      images,
      category,
      contentType,
      rarity: rarity || Rarity.COMMON,
      condition,
      metadata: { ...parsedMetadata, contentType },
      owner: req.user?._id,
      status: ProductStatus.AVAILABLE,
      availableForExchange: availableForExchange !== undefined ? availableForExchange : true,
    });

    await product.save();

    // Add to user's products
    user.products.push(new mongoose.Types.ObjectId(product._id));
    await user.save();

    // Create initial provenance entry
    const provenance = new Provenance({
      product: product._id,
      history: [
        {
          owner: req.user?._id,
          ownerName: user.name,
          acquiredDate: new Date(),
        },
      ],
    });
    await provenance.save();

    // Create authenticity record
    const authenticity = new Authenticity({
      product: product._id,
    });
    await authenticity.save();

    res.status(201).json(product);
  } catch (error) {
    next(error);
  }
};

// Get all products with filtering and pagination
export const getProducts = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const {
      contentType,
      rarity,
      condition,
      status,
      availableForExchange,
      search,
      page = 1,
      limit = 20,
      sortBy = 'createdAt',
      sortOrder = 'desc',
    } = req.query;

    const filter: any = {};

    if (contentType) filter.contentType = contentType;
    if (rarity) filter.rarity = rarity;
    if (condition) filter.condition = condition;
    if (status) filter.status = status;
    if (availableForExchange !== undefined) filter.availableForExchange = availableForExchange === 'true';

    if (search) {
      filter.$or = [
        { title: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } },
      ];
    }

    const skip = (parseInt(page as string) - 1) * parseInt(limit as string);
    const sort: any = {};
    sort[sortBy as string] = sortOrder === 'asc' ? 1 : -1;

    const products = await Product.find(filter)
      .populate('owner', 'name email avatar')
      .sort(sort)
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

// Get product by ID
export const getProductById = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const product = await Product.findById(req.params.id).populate(
      'owner',
      'name email avatar bio'
    );

    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }

    // Increment views
    product.views += 1;
    await product.save();

    res.json(product);
  } catch (error) {
    next(error);
  }
};

// Update product
export const updateProduct = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
) => {
  try {
    const { title, description, contentType, rarity, condition, metadata, status, availableForExchange } = req.body;

    const product = await Product.findById(req.params.id);

    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }

    if (product.owner.toString() !== req.user?._id) {
      return res.status(401).json({ message: 'User not authorized' });
    }

    // Handle new images
    const newImages: string[] = [];
    if (req.files && Array.isArray(req.files)) {
      newImages.push(...req.files.map((file: any) => file.path));
    } else if (req.file) {
      newImages.push(req.file.path);
    }

    const updateData: any = {};
    if (title) updateData.title = title;
    if (description) updateData.description = description;
    if (contentType) updateData.contentType = contentType;
    if (rarity) updateData.rarity = rarity;
    if (condition) updateData.condition = condition;
    if (status) updateData.status = status;
    if (availableForExchange !== undefined) updateData.availableForExchange = availableForExchange;
    if (metadata) {
      const parsedMetadata = typeof metadata === 'string' ? JSON.parse(metadata) : metadata;
      updateData.metadata = { ...parsedMetadata, contentType: contentType || product.contentType };
    }
    if (newImages.length > 0) {
      updateData.images = [...product.images, ...newImages];
    }

    const updatedProduct = await Product.findByIdAndUpdate(
      req.params.id,
      { $set: updateData },
      { new: true }
    ).populate('owner', 'name email avatar');

    res.json(updatedProduct);
  } catch (error) {
    next(error);
  }
};

// Delete product
export const deleteProduct = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
) => {
  try {
    const product = await Product.findById(req.params.id);

    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }

    if (product.owner.toString() !== req.user?._id) {
      return res.status(401).json({ message: 'User not authorized' });
    }

    // Delete images from cloudinary
    for (const imageUrl of product.images) {
      const publicId = imageUrl.split('/').pop()?.split('.')[0];
      if (publicId) {
        await deleteImage(publicId);
      }
    }

    // Delete related records
    await Authenticity.deleteOne({ product: product._id });
    await Provenance.deleteOne({ product: product._id });

    await Product.findByIdAndDelete(req.params.id);

    res.json({ message: 'Product deleted successfully' });
  } catch (error) {
    next(error);
  }
};

// Get user's products
export const getUserProducts = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
) => {
  try {
    const products = await Product.find({ owner: req.user?._id }).sort({ createdAt: -1 });
    res.json(products);
  } catch (error) {
    next(error);
  }
};

// Get featured rare products
export const getRareProducts = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { limit = 10 } = req.query;

    const products = await Product.find({
      rarity: {
        $in: [Rarity.VERY_RARE, Rarity.ULTRA_RARE, Rarity.ONE_OF_A_KIND],
      },
      status: ProductStatus.AVAILABLE,
    })
      .populate('owner', 'name email avatar')
      .sort({ rarity: -1, createdAt: -1 })
      .limit(parseInt(limit as string));

    res.json(products);
  } catch (error) {
    next(error);
  }
};

// Get products by content type
export const getProductsByContentType = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { contentType } = req.params;
    const { page = 1, limit = 20 } = req.query;

    const skip = (parseInt(page as string) - 1) * parseInt(limit as string);

    const products = await Product.find({ contentType })
      .populate('owner', 'name email avatar')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(parseInt(limit as string));

    const total = await Product.countDocuments({ contentType });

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

// Add to wishlist
export const addToWishlist = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
) => {
  try {
    const { productId } = req.body;

    const user = await User.findById(req.user?._id);
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    const product = await Product.findById(productId);
    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }

    const productObjectId = new mongoose.Types.ObjectId(productId);
    if (!user.wishlist.some(id => id.equals(productObjectId))) {
      user.wishlist.push(productObjectId);
      await user.save();
    }

    res.json({ message: 'Added to wishlist', wishlist: user.wishlist });
  } catch (error) {
    next(error);
  }
};

// Remove from wishlist
export const removeFromWishlist = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
) => {
  try {
    const { productId } = req.params;

    const user = await User.findById(req.user?._id);
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    user.wishlist = user.wishlist.filter(
      id => id.toString() !== productId
    );
    await user.save();

    res.json({ message: 'Removed from wishlist', wishlist: user.wishlist });
  } catch (error) {
    next(error);
  }
};

// Get user's wishlist
export const getWishlist = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
) => {
  try {
    const user = await User.findById(req.user?._id).populate({
      path: 'wishlist',
      populate: { path: 'owner', select: 'name email avatar' },
    });

    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    res.json(user.wishlist);
  } catch (error) {
    next(error);
  }
};

// Toggle product availability for exchange
export const toggleProductAvailability = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
) => {
  try {
    const { id } = req.params;
    
    const product = await Product.findById(id);
    
    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }

    // Check if user owns the product
    if (product.owner.toString() !== req.user?._id.toString()) {
      return res.status(403).json({ message: "Not authorized to modify this product" });
    }

    // Toggle availability
    product.availableForExchange = !product.availableForExchange;
    await product.save();

    res.json({ 
      message: `Product ${product.availableForExchange ? 'activated' : 'deactivated'} for exchange`,
      product 
    });
  } catch (error) {
    next(error);
  }
};
