import PropTypes from "prop-types";
import { Label } from "./ui/label";
import { Input } from "./ui/input";
import { DollarSign } from "lucide-react";
import { cn } from "@/lib/utils";

export const CurrencyInput = ({
  id,
  value,
  onChange,
  label,
  disabled = false,
  required = false,
  maxLength,
  showCharCounter = false,
  placeholder = "0.00",
  className,
  inputClass,
  labelClass,
  errorMessage,
  gridWidth,
}) => {
  const handleChange = (e) => {
    const newValue = e.target.value;
    
    // If maxLength is specified, enforce it for the raw value
    if (maxLength && newValue.length > maxLength) {
      return; // Don't allow input beyond maxLength
    }
    
    // Call the original onChange
    onChange?.(e);
  };

  const currentLength = value ? String(value).length : 0;

  return (
    <div className={cn("space-y-2", gridWidth, className)}>
      <Label 
        htmlFor={id} 
        className={cn("text-md font-semibold", labelClass)}
      >
        {label} {required && <span className="text-red-500">*</span>}
      </Label>
      <div className="relative">
        <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4" />
        <Input
          id={id}
          type="number"
          min="0"
          step="0.01"
          value={value}
          onChange={handleChange}
          className={cn(
            "pl-8 w-full text-xl",
            inputClass,
            errorMessage && "border-red-500 focus-visible:ring-red-500"
          )}
          placeholder={placeholder}
          disabled={disabled}
          required={required}
          maxLength={maxLength}
        />
      </div>
      {showCharCounter && maxLength && (
        <div className="text-xs text-gray-500 text-right">
          {currentLength}/{maxLength}
        </div>
      )}
      {errorMessage && (
        <p className="text-red-500 text-sm">{errorMessage}</p>
      )}
    </div>
  );
};

CurrencyInput.propTypes = {
  id: PropTypes.string,
  value: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
  onChange: PropTypes.func,
  label: PropTypes.string,
  disabled: PropTypes.bool,
  required: PropTypes.bool,
  maxLength: PropTypes.number,
  showCharCounter: PropTypes.bool,
  placeholder: PropTypes.string,
  className: PropTypes.string,
  inputClass: PropTypes.string,
  labelClass: PropTypes.string,
  errorMessage: PropTypes.string,
  gridWidth: PropTypes.string,
};
