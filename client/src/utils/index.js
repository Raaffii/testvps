import { contactStatusOptions } from "./data";

export const getStatusBadgeVariant = (status) => {
  const variants = {
    pending: "default",
    oncourse: "info",
    completedcourse: "success",
    ontreatment: "warning",
    completedtreatment: "success",
    outstandingpayment: "destructive",
    graduated: "success",
    discontinue: "destructive",
  };
  return variants[status.toLowerCase()] || "outline";
};

export const formatStatusDisplay = (status) => {
  if (!status) return "N/A";

  const statusOption = contactStatusOptions.find(
    (option) => option.value === status.toLowerCase()
  );

  return statusOption?.label || status;
};

export const capitalizeFirstLetter = (str) => {
  if (!str) return str;
  return str
    .split(" ")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
    .join(" ");
};

export const calculateProgress = (attendance, maxAttendance) => {
  const attended = parseInt(attendance, 10) || 0;
  const max = parseInt(maxAttendance, 10) || 1;
  const result = Math.round((attended / max) * 100);
  if (result > 100) {
    return 100;
  }
  return result;
};

export const formatDateTime = (dateString) => {
  const date = new Date(dateString);

  const day = date.getDate().toString().padStart(2, "0");
  const month = (date.getMonth() + 1).toString().padStart(2, "0");
  const year = date.getFullYear();
  const hours = date.getHours().toString().padStart(2, "0");
  const minutes = date.getMinutes().toString().padStart(2, "0");
  const seconds = date.getSeconds().toString().padStart(2, "0");

  return `${day}-${month}-${year} ${hours}:${minutes}:${seconds}`;
};

export const formatDate = (dateString) => {
  const date = new Date(dateString);

  const day = date.getDate().toString().padStart(2, "0");
  const month = (date.getMonth() + 1).toString().padStart(2, "0");
  const year = date.getFullYear();

  return `${day}-${month}-${year}`;
};

export const formatDisplayDateShort = (isoDate) => {
  if (!isoDate) return null;
  const dateObj = new Date(isoDate);
  if (isNaN(dateObj)) return isoDate;
  return dateObj.toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
};

export const getUserInitials = (userName) => {
  if (!userName || typeof userName !== "string") {
    return "AA";
  }

  // Remove extra spaces and get the first two characters
  const cleanName = userName.trim();
  return cleanName.slice(0, 2).toUpperCase();
};

export const formatAddress = (contact) => {
  if (!contact) return "No address provided";

  const parts = [];
  if (contact.hseno) parts.push(`#${contact.hseno}`);
  if (contact.buildingname) parts.push(contact.buildingname);
  if (contact.floor && contact.unit)
    parts.push(`${contact.floor}-${contact.unit}`);
  else if (contact.floor) parts.push(`Floor ${contact.floor}`);
  else if (contact.unit) parts.push(`Unit ${contact.unit}`);
  if (contact.streetname) parts.push(contact.streetname);
  if (contact.postalcode) parts.push(contact.postalcode);
  return parts.join(", ") || "No address provided";
};
