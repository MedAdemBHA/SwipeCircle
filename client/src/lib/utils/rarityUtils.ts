import { Rarity, Condition, ContentType } from "../../types";

// Rarity color mapping
export const getRarityColor = (rarity: Rarity): string => {
  switch (rarity) {
    case Rarity.COMMON:
      return "text-gray-500 bg-gray-100 border-gray-300";
    case Rarity.UNCOMMON:
      return "text-green-600 bg-green-100 border-green-300";
    case Rarity.RARE:
      return "text-blue-600 bg-blue-100 border-blue-300";
    case Rarity.VERY_RARE:
      return "text-purple-600 bg-purple-100 border-purple-300";
    case Rarity.ULTRA_RARE:
      return "text-orange-600 bg-orange-100 border-orange-300";
    case Rarity.ONE_OF_A_KIND:
      return "text-yellow-600 bg-gradient-to-r from-yellow-100 to-orange-100 border-yellow-400";
    default:
      return "text-gray-500 bg-gray-100 border-gray-300";
  }
};

// Rarity text color only
export const getRarityTextColor = (rarity: Rarity): string => {
  switch (rarity) {
    case Rarity.COMMON:
      return "text-gray-600";
    case Rarity.UNCOMMON:
      return "text-green-600";
    case Rarity.RARE:
      return "text-blue-600";
    case Rarity.VERY_RARE:
      return "text-purple-600";
    case Rarity.ULTRA_RARE:
      return "text-orange-600";
    case Rarity.ONE_OF_A_KIND:
      return "text-yellow-600";
    default:
      return "text-gray-600";
  }
};

// Format rarity label
export const formatRarityLabel = (rarity: Rarity): string => {
  return rarity
    .split("_")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
};

// Condition color mapping
export const getConditionColor = (condition: Condition): string => {
  switch (condition) {
    case Condition.MINT:
      return "text-emerald-600 bg-emerald-100 border-emerald-300";
    case Condition.NEAR_MINT:
      return "text-green-600 bg-green-100 border-green-300";
    case Condition.EXCELLENT:
      return "text-blue-600 bg-blue-100 border-blue-300";
    case Condition.GOOD:
      return "text-yellow-600 bg-yellow-100 border-yellow-300";
    case Condition.FAIR:
      return "text-orange-600 bg-orange-100 border-orange-300";
    case Condition.POOR:
      return "text-red-600 bg-red-100 border-red-300";
    default:
      return "text-gray-500 bg-gray-100 border-gray-300";
  }
};

// Format condition label
export const formatConditionLabel = (condition: Condition): string => {
  return condition
    .split("_")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
};

// Format content type label
export const formatContentTypeLabel = (contentType: ContentType): string => {
  return contentType
    .split("_")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
};

// Get content type icon (using emoji for now, can be replaced with Lucide icons)
export const getContentTypeIcon = (contentType: ContentType): string => {
  switch (contentType) {
    case ContentType.BOOK:
      return "📚";
    case ContentType.VIDEO_GAME:
      return "🎮";
    case ContentType.RETRO_GAME:
      return "🕹️";
    case ContentType.COLLECTIBLE:
      return "💎";
    case ContentType.RARE_MEDIA:
      return "📼";
    case ContentType.LIMITED_EDITION:
      return "⭐";
    case ContentType.SPECIAL_EDITION:
      return "✨";
    default:
      return "📦";
  }
};

// Format price
export const formatPrice = (price: number): string => {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "EUR",
  }).format(price);
};

// Format date
export const formatDate = (dateString: string): string => {
  return new Date(dateString).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
};
