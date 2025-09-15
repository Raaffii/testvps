export const handleServiceError = (error, defaultMessage) => {
  // Handle network/connection errors
  if (error.code === "ERR_NETWORK" || error.code === "ERR_CONNECTION_REFUSED") {
    throw new Error("Server is not available. Please try again later.");
  } else if (
    error.message &&
    error.message.includes("ERR_CONNECTION_REFUSED")
  ) {
    throw new Error("Server is not available. Please try again later.");
  } else if (error.message && error.message.includes("Network Error")) {
    throw new Error("Network error. Please check your internet connection.");
  }

  // Handle API errors (Zod + normal API error)
  if (error.response && error.response.data) {
    const { errors, error: apiError, message } = error.response.data;

    if (Array.isArray(errors) && errors.length > 0) {
      // ✅ Use only the first validation error
      throw new Error(errors[0].message || message || defaultMessage);
    }

    if (apiError?.message) {
      throw new Error(apiError.message || defaultMessage);
    }

    if (message) {
      throw new Error(message);
    }
  }

  // Fallback error
  throw new Error(error.message || defaultMessage);
};
