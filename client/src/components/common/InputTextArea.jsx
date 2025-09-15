import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";
import { Label } from "recharts";

export const InputTextArea = ({
  gridWidth,
  label,
  placeholder,
  onChange,
  required = false,
  inputClass,
  value,
  errorMessage,
  maxLength,
  disabled = false,
  name,
  rows = 4,
  labelClass,
}) => {
  return (
    <div className={cn("space-y-2", gridWidth)}>
      {label && (
        <Label className={cn("block font-semibold text-lg", labelClass)}>
          {label} {required && <span className="text-red-500">*</span>}
        </Label>
      )}
      <Textarea
        placeholder={placeholder}
        className={cn(
          "w-full resize-y",
          inputClass,
          errorMessage && "border-red-500 focus-visible:ring-red-500"
        )}
        onChange={onChange}
        required={required}
        value={value || ""}
        maxLength={maxLength}
        disabled={disabled}
        name={name}
        rows={rows}
      />
      {errorMessage && <p className="text-red-500 text-sm">{errorMessage}</p>}
    </div>
  );
};
