export const Badge = ({ children, variant = "default", className = "" }) => {
  const baseStyles =
    "inline-flex items-center rounded-full px-4 py-1 text-sm font-semibold transition-colors";

  const variantStyles = {
    default: "bg-primary/10 text-primary hover:bg-primary/20",
    info: "bg-blue-100 text-blue-800 hover:bg-blue-200",
    success: "bg-green-100 text-green-800 hover:bg-green-200",
    destructive: "bg-red-100 text-red-800 hover:bg-red-200",
    warning: "bg-yellow-100 text-yellow-800 hover:bg-yellow-200",
    outline: "border border-primary text-primary",
  };

  const combinedClassName = `${baseStyles} ${
    variantStyles[variant] || variantStyles.default
  } ${className}`;

  return <div className={combinedClassName}>{children}</div>;
};
