import { Condition } from "../types";
import {
  getConditionColor,
  formatConditionLabel,
} from "../lib/utils/rarityUtils";

interface ConditionBadgeProps {
  condition: Condition;
  size?: "sm" | "md" | "lg";
}

const ConditionBadge = ({ condition, size = "md" }: ConditionBadgeProps) => {
  const sizeClasses = {
    sm: "text-xs px-2 py-0.5",
    md: "text-sm px-3 py-1",
    lg: "text-base px-4 py-1.5",
  };

  return (
    <span
      className={`inline-flex items-center font-semibold rounded-full border ${getConditionColor(
        condition
      )} ${sizeClasses[size]}`}
    >
      {formatConditionLabel(condition)}
    </span>
  );
};

export default ConditionBadge;
