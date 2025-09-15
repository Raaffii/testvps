import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { cn } from "@/lib/utils";
import { Label } from "./ui/label";

export const InputSelect = ({
  gridWidth,
  label,
  options,
  placeholder,
  onValueChange,
  required = false,
  inputClass,
  value,
  errorMessage,
  disabled = false,
  name,
  labelClass,
}) => {
  return (
    <div className={cn("space-y-2", gridWidth)}>
      {label && (
        <Label className={cn("block font-semibold text-lg", labelClass)}>
          {label} {required && <span className="text-red-500">*</span>}
        </Label>
      )}
      <Select
        value={value || ""}
        onValueChange={onValueChange}
        name={name}
        disabled={disabled}
      >
        <SelectTrigger
          className={cn(
            "w-full",
            inputClass,
            errorMessage && "border-red-500 focus:ring-red-500",
            disabled && "opacity-50 cursor-not-allowed"
          )}
          disabled={disabled}
        >
          <SelectValue placeholder={placeholder} />
        </SelectTrigger>
        <SelectContent>
          {options.map((option) => (
            <SelectItem key={option.value} value={option.value}>
              {option.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
      {errorMessage && <p className="text-red-500 text-sm">{errorMessage}</p>}
    </div>
  );
};
