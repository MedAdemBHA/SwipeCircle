import mongoose, { Document, Schema } from "mongoose";
import { ContentType, Rarity, Condition, ProductStatus } from "../types/enums";

// Base metadata interface
export interface IBaseMetadata {
  contentType: ContentType;
}

// Book-specific metadata
export interface IBookMetadata extends IBaseMetadata {
  contentType: ContentType.BOOK;
  isbn?: string;
  pages?: number;
  publisher?: string;
  publicationYear?: number;
  edition?: string;
  language?: string;
}

// Video Game metadata
export interface IVideoGameMetadata extends IBaseMetadata {
  contentType: ContentType.VIDEO_GAME;
  platform: string;
  developer?: string;
  publisher?: string;
  releaseYear?: number;
  genre?: string;
  hasOriginalPackaging: boolean;
  isSealed?: boolean;
  region?: string;
}

// Retro Game metadata
export interface IRetroGameMetadata extends IBaseMetadata {
  contentType: ContentType.RETRO_GAME;
  console: string;
  releaseYear?: number;
  cartridgeCondition?: Condition;
  hasBox: boolean;
  hasManual: boolean;
  boxArtQuality?: Condition;
  region?: string;
}

// Collectible metadata
export interface ICollectibleMetadata extends IBaseMetadata {
  contentType: ContentType.COLLECTIBLE;
  category: string;
  origin?: string;
  manufacturer?: string;
  productionYear?: number;
  serialNumber?: string;
  certificateNumber?: string;
  edition?: string;
  material?: string;
}

// Rare Media metadata
export interface IRareMediaMetadata extends IBaseMetadata {
  contentType: ContentType.RARE_MEDIA;
  format: string; // VHS, Vinyl, Cassette, LaserDisc, etc.
  artist?: string;
  title?: string;
  releaseYear?: number;
  productionBatch?: string;
  label?: string;
  catalogNumber?: string;
}

// Limited/Special Edition metadata
export interface ILimitedEditionMetadata extends IBaseMetadata {
  contentType: ContentType.LIMITED_EDITION | ContentType.SPECIAL_EDITION;
  baseProduct: string;
  editionName: string;
  editionNumber?: string;
  totalProduced?: number;
  releaseYear?: number;
  specialFeatures?: string[];
}

export type ProductMetadata =
  | IBookMetadata
  | IVideoGameMetadata
  | IRetroGameMetadata
  | ICollectibleMetadata
  | IRareMediaMetadata
  | ILimitedEditionMetadata;

// Main Product Interface
export interface IProduct extends Document {
  _id: string;
  title: string;
  description: string;
  images: string[];
  category: string;
  contentType: ContentType;
  rarity: Rarity;
  condition: Condition;
  metadata: ProductMetadata;
  owner: mongoose.Types.ObjectId;
  status: ProductStatus;
  availableForExchange: boolean;
  views: number;
  likes: number;
  createdAt: Date;
  updatedAt: Date;
}

// Metadata Schema (flexible for different types)
const MetadataSchema = new Schema(
  {
    // Common fields
    contentType: {
      type: String,
      enum: Object.values(ContentType),
      required: true,
    },

    // Book fields
    isbn: String,
    pages: Number,
    publisher: String,
    publicationYear: Number,
    edition: String,
    language: String,

    // Video Game fields
    platform: String,
    developer: String,
    releaseYear: Number,
    genre: String,
    hasOriginalPackaging: Boolean,
    isSealed: Boolean,
    region: String,

    // Retro Game fields
    console: String,
    cartridgeCondition: {
      type: String,
      enum: Object.values(Condition),
    },
    hasBox: Boolean,
    hasManual: Boolean,
    boxArtQuality: {
      type: String,
      enum: Object.values(Condition),
    },

    // Collectible fields
    category: String,
    origin: String,
    manufacturer: String,
    productionYear: Number,
    serialNumber: String,
    certificateNumber: String,
    material: String,

    // Rare Media fields
    format: String,
    artist: String,
    label: String,
    catalogNumber: String,

    // Limited/Special Edition fields
    baseProduct: String,
    editionName: String,
    editionNumber: String,
    totalProduced: Number,
    specialFeatures: [String],
  },
  { _id: false }
);

// Main Product Schema
const ProductSchema: Schema = new Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },
    description: {
      type: String,
      required: true,
    },
    images: {
      type: [String],
      required: true,
      validate: {
        validator: function (v: string[]) {
          return v && v.length > 0;
        },
        message: "At least one image is required",
      },
    },
    category: {
      type: String,
      required: true,
      trim: true,
    },
    contentType: {
      type: String,
      enum: Object.values(ContentType),
      required: true,
    },
    rarity: {
      type: String,
      enum: Object.values(Rarity),
      required: true,
      default: Rarity.COMMON,
    },
    condition: {
      type: String,
      enum: Object.values(Condition),
      required: true,
    },
    metadata: {
      type: MetadataSchema,
      required: true,
    },
    owner: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    status: {
      type: String,
      enum: Object.values(ProductStatus),
      default: ProductStatus.AVAILABLE,
    },
    availableForExchange: {
      type: Boolean,
      default: true,
    },
    views: {
      type: Number,
      default: 0,
    },
    likes: {
      type: Number,
      default: 0,
    },
  },
  {
    timestamps: true,
  }
);

// Indexes for better query performance
ProductSchema.index({ contentType: 1, rarity: 1 });
ProductSchema.index({ owner: 1 });
ProductSchema.index({ status: 1 });
ProductSchema.index({ price: 1 });
ProductSchema.index({ createdAt: -1 });

export const Product = mongoose.model<IProduct>("Product", ProductSchema);
