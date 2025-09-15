import { cn } from "@/lib/utils";

export const PaymentTypeBadge = ({ type }) => {
  // Normalize type to handle case variations
  const normalizedType = type?.toUpperCase() || "";

  const getBadgeStyles = (paymentType) => {
    switch (paymentType) {
      case "CASH":
        return "bg-green-100 text-green-800 hover:bg-green-200";
      case "TRANSFER":
        return "bg-blue-100 text-blue-800 hover:bg-blue-200";
      case "NETS":
        return "bg-purple-100 text-purple-800 hover:bg-purple-200";
      default:
        return "bg-gray-100 text-gray-800 hover:bg-gray-200";
    }
  };

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium border",
        getBadgeStyles(normalizedType)
      )}
    >
      {normalizedType}
    </span>
  );
};
