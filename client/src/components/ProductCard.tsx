import { Link } from "react-router-dom";
import { Product } from "../types";
import RarityBadge from "./RarityBadge";
import ConditionBadge from "./ConditionBadge";
import { formatContentTypeLabel } from "../lib/utils/rarityUtils";
import { Eye, Heart } from "lucide-react";

interface ProductCardProps {
  product: Product;
}

const ProductCard = ({ product }: ProductCardProps) => {
  return (
    <Link
      to={`/product/${product._id}`}
      className="group bg-white rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 border border-gray-200 hover:border-orange-400"
    >
      {/* Image Container */}
      <div className="relative aspect-[4/3] overflow-hidden bg-gray-100">
        <img
          src={product.images[0]}
          alt={product.title}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
        />
        
        {/* Rarity Badge Overlay */}
        <div className="absolute top-3 left-3">
          <RarityBadge rarity={product.rarity} size="sm" />
        </div>

        {/* Status Badge */}
        {product.status !== "available" && (
          <div className="absolute top-3 right-3">
            <span className="bg-red-500 text-white text-xs font-bold px-2 py-1 rounded-full uppercase">
              {product.status}
            </span>
          </div>
        )}

        {/* Stats Overlay */}
        <div className="absolute bottom-3 right-3 flex gap-2">
          <div className="bg-black/60 backdrop-blur-sm text-white text-xs px-2 py-1 rounded-full flex items-center gap-1">
            <Eye size={12} />
            <span>{product.views}</span>
          </div>
          <div className="bg-black/60 backdrop-blur-sm text-white text-xs px-2 py-1 rounded-full flex items-center gap-1">
            <Heart size={12} />
            <span>{product.likes}</span>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="p-4">
        {/* Content Type */}
        <div className="text-xs text-orange-600 font-semibold uppercase tracking-wide mb-1">
          {formatContentTypeLabel(product.contentType)}
        </div>

        {/* Title */}
        <h3 className="text-lg font-bold text-gray-900 mb-2 line-clamp-2 group-hover:text-orange-600 transition-colors">
          {product.title}
        </h3>

        {/* Description */}
        <p className="text-sm text-gray-600 mb-3 line-clamp-2">
          {product.description}
        </p>

        {/* Condition & Exchange Status Row */}
        <div className="flex items-center justify-between">
          <ConditionBadge condition={product.condition} size="sm" />
          {product.availableForExchange && (
            <div className="bg-green-100 text-green-700 text-xs font-bold px-3 py-1 rounded-full">
              Available for Exchange
            </div>
          )}
        </div>
      </div>
    </Link>
  );
};

export default ProductCard;
