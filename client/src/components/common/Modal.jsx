import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
  DialogDescription,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useState } from "react";
import PropTypes from "prop-types";
import { InputText } from "./InputText";
import { InputTextArea } from "./InputTextArea";
import { Label } from "../ui/label";

export const Modal = ({
  isOpen,
  onClose,
  onSubmit,
  title,
  formData,
  setFormData,
  submitButtonText = "Submit",
  description,
  fields,
  readOnly = false,
  layoutConfig = [],
  customRender,
  maxContentHeight = "600px",
  isSubmitting = false,
}) => {
  const [errors, setErrors] = useState({});

  const validateForm = () => {
    const newErrors = {};
    let isValid = true;

    fields.forEach((field) => {
      if (
        field.isRequired &&
        (!formData[field.name] ||
          (typeof formData[field.name] === "string" &&
            formData[field.name].trim() === ""))
      ) {
        newErrors[field.name] = `${field.label} is required`;
        isValid = false;
      }
    });

    setErrors(newErrors);
    return isValid;
  };

  const handleSubmit = () => {
    if (!readOnly && !isSubmitting && validateForm()) {
      onSubmit();
    }
  };

  const renderField = (field) => {
    const commonProps = {
      placeholder: field.placeholder,
      value: formData[field.name] ?? "",
      className: `${errors[field.name] ? "border-red-500" : ""} w-full text-lg`,
      required: field.isRequired,
      disabled: readOnly || isSubmitting,
      maxLength: field.maxLength,
      "aria-invalid": !!errors[field.name],
      "aria-describedby": errors[field.name]
        ? `${field.name}-error`
        : undefined,
    };

    switch (field.type) {
      case "date":
        return (
          <div className="relative w-full">
            <InputText
              type="date"
              {...commonProps}
              onChange={(e) =>
                setFormData({ ...formData, [field.name]: e.target.value })
              }
              className={`${commonProps.className} min-h-[40px] py-2 px-3`}
              style={{
                maxHeight: "none",
                height: "auto",
              }}
            />
          </div>
        );
      case "text":
      case "email":
      case "password":
      case "number":
        return (
          <InputText
            type={field.type}
            {...commonProps}
            onChange={(e) =>
              setFormData({ ...formData, [field.name]: e.target.value })
            }
          />
        );
      case "textarea":
        return (
          <InputTextArea
            {...commonProps}
            onChange={(e) =>
              setFormData({ ...formData, [field.name]: e.target.value })
            }
            className={`min-h-[100px] ${
              errors[field.name] ? "border-red-500" : ""
            }`}
          />
        );
      case "select":
        return (
          <Select
            value={String(formData[field.name] ?? "")}
            onValueChange={(value) =>
              setFormData({ ...formData, [field.name]: value })
            }
            disabled={readOnly || isSubmitting} // Disable during submission
          >
            <SelectTrigger
              className={`h-auto ${errors[field.name] ? "border-red-500" : ""}`}
            >
              <SelectValue placeholder={field.placeholder} />
            </SelectTrigger>
            <SelectContent>
              {field.options.map((option) => (
                <SelectItem key={option.value} value={String(option.value)}>
                  {option.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        );
      case "multiselect-display":
        return field.render ? field.render() : null;
      case "custom":
        return customRender?.[field.name]?.();
      default:
        return null;
    }
  };

  const renderFormFields = () => {
    const content = layoutConfig.length ? (
      <div className="space-y-4 w-full p-2">
        {layoutConfig.map((row, rowIndex) => (
          <div
            key={rowIndex}
            className={`grid grid-cols-1 md:grid-cols-${row.length} gap-4`}
          >
            {row.map((fieldName) => {
              const field = fields.find((f) => f.name === fieldName);
              return field ? (
                <div key={field.name} className="space-y-2 flex-1">
                  <Label className="text-sm font-medium">
                    {field.label}
                    {field.isRequired && !readOnly && (
                      <span className="text-red-500 ml-1">*</span>
                    )}
                  </Label>
                  {renderField(field)}
                  {errors[field.name] && (
                    <p
                      id={`${field.name}-error`}
                      className="text-sm text-red-500 mt-1"
                    >
                      {errors[field.name]}
                    </p>
                  )}
                </div>
              ) : null;
            })}
          </div>
        ))}
      </div>
    ) : (
      <div className="space-y-4 w-full p-2">
        {fields.map((field) => (
          <div key={field.name} className="space-y-2">
            <Label className="text-sm font-medium">
              {field.label}
              {field.isRequired && !readOnly && (
                <span className="text-red-500 ml-1">*</span>
              )}
            </Label>
            {renderField(field)}
            {errors[field.name] && (
              <p
                id={`${field.name}-error`}
                className="text-sm text-red-500 mt-1"
              >
                {errors[field.name]}
              </p>
            )}
          </div>
        ))}
      </div>
    );

    return (
      <div className="flex flex-col flex-1 min-h-0">
        <div
          className="flex-1 overflow-y-auto pr-2"
          style={{ maxHeight: maxContentHeight }}
        >
          {content}
        </div>
      </div>
    );
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="flex flex-col overflow-y-auto max-h-[90vh] md:min-w-[600px]">
        <DialogHeader className="flex-shrink-0 text-primary">
          <DialogTitle className="text-2xl px-2 font-semibold md:text-3xl">
            {title}
          </DialogTitle>
          <DialogDescription className="px-2">
            {description || " "}
          </DialogDescription>
        </DialogHeader>
        <form className="space-y-6">
          {renderFormFields()}
          {!readOnly && (
            <DialogFooter className="gap-2 px-3 md:px-4">
              <Button
                type="button"
                variant="outline"
                onClick={onClose}
                disabled={isSubmitting}
              >
                Cancel
              </Button>
              <Button
                type="button"
                onClick={handleSubmit}
                disabled={isSubmitting}
              >
                {isSubmitting ? "Submitting..." : submitButtonText}
              </Button>
            </DialogFooter>
          )}
        </form>
      </DialogContent>
    </Dialog>
  );
};

Modal.propTypes = {
  isOpen: PropTypes.bool.isRequired,
  onClose: PropTypes.func.isRequired,
  onSubmit: PropTypes.func,
  title: PropTypes.string.isRequired,
  description: PropTypes.string,
  formData: PropTypes.object.isRequired,
  setFormData: PropTypes.func.isRequired,
  submitButtonText: PropTypes.string,
  maxContentHeight: PropTypes.string,
  fields: PropTypes.arrayOf(
    PropTypes.shape({
      name: PropTypes.string.isRequired,
      label: PropTypes.string.isRequired,
      type: PropTypes.string.isRequired,
      placeholder: PropTypes.string,
      isRequired: PropTypes.bool,
      maxLength: PropTypes.number,
      options: PropTypes.arrayOf(
        PropTypes.shape({
          value: PropTypes.oneOfType([PropTypes.string, PropTypes.number])
            .isRequired,
          label: PropTypes.string.isRequired,
        })
      ),
      render: PropTypes.func,
    })
  ).isRequired,
  readOnly: PropTypes.bool,
  layoutConfig: PropTypes.arrayOf(PropTypes.arrayOf(PropTypes.string)),
  customRender: PropTypes.object,
  isSubmitting: PropTypes.bool,
};

export default Modal;
