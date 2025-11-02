// Enums
export enum ContentType {
  BOOK = "book",
  VIDEO_GAME = "video_game",
  RETRO_GAME = "retro_game",
  COLLECTIBLE = "collectible",
  RARE_MEDIA = "rare_media",
  LIMITED_EDITION = "limited_edition",
  SPECIAL_EDITION = "special_edition",
}

export enum Rarity {
  COMMON = "common",
  UNCOMMON = "uncommon",
  RARE = "rare",
  VERY_RARE = "very_rare",
  ULTRA_RARE = "ultra_rare",
  ONE_OF_A_KIND = "one_of_a_kind",
}

export enum Condition {
  MINT = "mint",
  NEAR_MINT = "near_mint",
  EXCELLENT = "excellent",
  GOOD = "good",
  FAIR = "fair",
  POOR = "poor",
}

export enum AuthenticityStatus {
  VERIFIED = "verified",
  PENDING = "pending",
  UNVERIFIED = "unverified",
  DISPUTED = "disputed",
}

export enum UserRole {
  USER = "user",
  ADMIN = "admin",
}

export enum ProductStatus {
  AVAILABLE = "available",
  RESERVED = "reserved",
  SOLD = "sold",
  UNAVAILABLE = "unavailable",
}

// User Interface
export interface User {
  _id: string;
  name: string;
  email: string;
  role: UserRole;
  avatar?: string;
  bio?: string;
  products?: string[];
  wishlist?: string[];
  createdAt?: string;
  updatedAt?: string;
}

// Legacy Book Interface
export interface Book {
  _id: string;
  title: string;
  author: string;
  genre: string;
  description: string;
  picture: string;
  owner?: {
    _id: string;
    name: string;
    email: string;
  };
}

// Product Metadata Types
export interface BaseMetadata {
  contentType: ContentType;
}

export interface BookMetadata extends BaseMetadata {
  contentType: ContentType.BOOK;
  isbn?: string;
  pages?: number;
  publisher?: string;
  publicationYear?: number;
  edition?: string;
  language?: string;
}

export interface VideoGameMetadata extends BaseMetadata {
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

export interface RetroGameMetadata extends BaseMetadata {
  contentType: ContentType.RETRO_GAME;
  console: string;
  releaseYear?: number;
  cartridgeCondition?: Condition;
  hasBox: boolean;
  hasManual: boolean;
  boxArtQuality?: Condition;
  region?: string;
}

export interface CollectibleMetadata extends BaseMetadata {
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

export interface RareMediaMetadata extends BaseMetadata {
  contentType: ContentType.RARE_MEDIA;
  format: string;
  artist?: string;
  title?: string;
  releaseYear?: number;
  productionBatch?: string;
  label?: string;
  catalogNumber?: string;
}

export interface LimitedEditionMetadata extends BaseMetadata {
  contentType: ContentType.LIMITED_EDITION | ContentType.SPECIAL_EDITION;
  baseProduct: string;
  editionName: string;
  editionNumber?: string;
  totalProduced?: number;
  releaseYear?: number;
  specialFeatures?: string[];
}

export type ProductMetadata =
  | BookMetadata
  | VideoGameMetadata
  | RetroGameMetadata
  | CollectibleMetadata
  | RareMediaMetadata
  | LimitedEditionMetadata;

// Product Interface
export interface Product {
  _id: string;
  title: string;
  description: string;
  images: string[];
  category: string;
  contentType: ContentType;
  rarity: Rarity;
  condition: Condition;
  metadata: ProductMetadata;
  owner: User | string;
  status: ProductStatus;
  availableForExchange: boolean;
  views: number;
  likes: number;
  createdAt: string;
  updatedAt: string;
}

// Authenticity Interface
export interface Authenticity {
  _id: string;
  product: string;
  status: AuthenticityStatus;
  certificateUrl?: string;
  certificateNumber?: string;
  verifiedBy?: string;
  verificationDate?: string;
  notes?: string;
  documents: string[];
  createdAt: string;
  updatedAt: string;
}

// Provenance Interface
export interface ProvenanceEntry {
  owner: string | User;
  ownerName: string;
  acquiredDate: string;
  soldDate?: string;
  price?: number;
  notes?: string;
}

export interface Provenance {
  _id: string;
  product: string;
  history: ProvenanceEntry[];
  createdAt: string;
  updatedAt: string;
}

// Content Type Option
export interface ContentTypeOption {
  value: ContentType;
  label: string;
}

// Pagination
export interface Pagination {
  page: number;
  limit: number;
  total: number;
  pages: number;
}

// API Response Types
export interface ProductsResponse {
  products: Product[];
  pagination: Pagination;
}

export interface AdminDashboardStats {
  overview: {
    totalUsers: number;
    totalProducts: number;
    totalBooks: number;
    totalExchanges: number;
    totalValue: number;
  };
  productsByType: Array<{ _id: ContentType; count: number }>;
  productsByRarity: Array<{ _id: Rarity; count: number }>;
  productsByStatus: Array<{ _id: ProductStatus; count: number }>;
  usersByRole: Array<{ _id: UserRole; count: number }>;
  recentUsers: User[];
  recentProducts: Product[];
}

// Legacy Exchange Request Types
export interface ExchangeRequestData {
  offeredBookId: string;
  requestedBookId: string;
}

export interface ExchangeRequest {
  _id: string;
  offeredBook: Book;
  requestedBook: Book;
  requester: User;
  requestee: User;
  status: "pending" | "accepted" | "rejected";
}
