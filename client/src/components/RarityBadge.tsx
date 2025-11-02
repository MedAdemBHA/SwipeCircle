import { Rarity } from "../types";
import { getRarityColor, formatRarityLabel } from "../lib/utils/rarityUtils";

interface RarityBadgeProps {
  rarity: Rarity;
  size?: "sm" | "md" | "lg";
}

const RarityBadge = ({ rarity, size = "md" }: RarityBadgeProps) => {
  const sizeClasses = {
    sm: "text-xs px-2 py-0.5",
    md: "text-sm px-3 py-1",
    lg: "text-base px-4 py-1.5",
  };

  return (
    <span
      className={`inline-flex items-center font-semibold rounded-full border ${getRarityColor(
        rarity
      )} ${sizeClasses[size]}`}
    >
      {formatRarityLabel(rarity)}
    </span>
  );
};

export default RarityBadge;
