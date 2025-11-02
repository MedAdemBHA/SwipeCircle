// Content Type Enum
export enum ContentType {
  BOOK = "book",
  VIDEO_GAME = "video_game",
  RETRO_GAME = "retro_game",
  COLLECTIBLE = "collectible",
  RARE_MEDIA = "rare_media",
  LIMITED_EDITION = "limited_edition",
  SPECIAL_EDITION = "special_edition",
}

// Rarity Classification System
export enum Rarity {
  COMMON = "common",
  UNCOMMON = "uncommon",
  RARE = "rare",
  VERY_RARE = "very_rare",
  ULTRA_RARE = "ultra_rare",
  ONE_OF_A_KIND = "one_of_a_kind",
}

// Condition Grading System
export enum Condition {
  MINT = "mint",
  NEAR_MINT = "near_mint",
  EXCELLENT = "excellent",
  GOOD = "good",
  FAIR = "fair",
  POOR = "poor",
}

// Authenticity Status
export enum AuthenticityStatus {
  VERIFIED = "verified",
  PENDING = "pending",
  UNVERIFIED = "unverified",
  DISPUTED = "disputed",
}

// User Roles
export enum UserRole {
  USER = "user",
  ADMIN = "admin",
}

// Product Status
export enum ProductStatus {
  AVAILABLE = "available",
  RESERVED = "reserved",
  SOLD = "sold",
  UNAVAILABLE = "unavailable",
}
