import PropTypes from "prop-types";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";
import { Label } from "../ui/label";

export const InputText = ({
  gridWidth,
  label,
  type = "text",
  placeholder,
  onChange,
  required = false,
  inputClass,
  value,
  errorMessage,
  maxLength = 50,
  min,
  max,
  disabled = false,
  name,
  labelClass,
}) => {
  const handleChange = (e) => {
    const newValue = e.target.value;

    if (type === "number") {
      // Remove non-digit characters
      const numericValue = newValue.replace(/\D/g, "");

      // Check maxLength
      if (maxLength && numericValue.length <= maxLength) {
        // Create a new event with the processed value
        const syntheticEvent = {
          ...e,
          target: {
            ...e.target,
            value: numericValue,
            name: name,
          },
        };
        onChange?.(syntheticEvent);
      }
      return;
    }

    // For all other types, call onChange directly
    onChange?.(e);
  };

  // Determine input type
  const inputType = type === "number" ? "text" : type;

  // Determine input mode
  const getInputMode = () => {
    if (type === "number") return "numeric";
    return undefined;
  };

  // Determine pattern
  const getPattern = () => {
    if (type === "number") return "[0-9]*";
    return undefined;
  };

  return (
    <div className={cn("space-y-2", gridWidth)}>
      {label && (
        <Label className={cn("block font-semibold text-lg", labelClass)}>
          {label} {required && <span className="text-red-500">*</span>}
        </Label>
      )}
      <Input
        type={inputType}
        inputMode={getInputMode()}
        pattern={getPattern()}
        placeholder={placeholder}
        className={cn(
          "w-full text-lg",
          inputClass,
          errorMessage && "border-red-500 focus-visible:ring-red-500"
        )}
        onChange={handleChange}
        required={required}
        value={value || ""}
        maxLength={maxLength}
        min={min}
        max={max}
        disabled={disabled}
        name={name}
      />
      {errorMessage && <p className="text-red-500 text-sm">{errorMessage}</p>}
    </div>
  );
};

InputText.propTypes = {
  gridWidth: PropTypes.string,
  label: PropTypes.string,
  type: PropTypes.string,
  placeholder: PropTypes.string,
  onChange: PropTypes.func,
  required: PropTypes.bool,
  inputClass: PropTypes.string,
  value: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
  errorMessage: PropTypes.string,
  maxLength: PropTypes.number,
  min: PropTypes.number,
  max: PropTypes.number,
  disabled: PropTypes.bool,
  name: PropTypes.string,
};
