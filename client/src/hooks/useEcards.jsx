import { useState, useCallback } from "react";
import { updateContactEcard, extendEcard } from "@/services/ecardService";

export const useEcards = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const updateEcardContact = useCallback(async (data) => {
    try {
      setLoading(true);
      const response = await updateContactEcard(data);
      return response;
    } catch (err) {
      console.error("Error fetching contacts:", err);

      let errorMessage = "Failed to update";

      // Handle specific error types
      if (err.response?.status === 403) {
        errorMessage = "You don't have permission to view contacts";
      } else if (err.response?.status === 404) {
        errorMessage = "Contacts not found";
      } else if (err.response?.status >= 500) {
        errorMessage = "Server error occurred while loading contacts";
      } else if (err.message) {
        errorMessage = err.message;
      }

      setError(errorMessage);

      setLoading(false);
      return { success: false, error: errorMessage };
    } finally {
      setLoading(false);
    }
  }, []);
  const ecardExtend = useCallback(async (data) => {
    try {
      setLoading(true);
      const response = await extendEcard(data);
      return response;
    } catch (err) {
      console.error("Error fetching contacts:", err);

      let errorMessage = "Failed to update";

      // Handle specific error types
      if (err.response?.status === 403) {
        errorMessage = "You don't have permission to view contacts";
      } else if (err.response?.status === 404) {
        errorMessage = "Contacts not found";
      } else if (err.response?.status >= 500) {
        errorMessage = "Server error occurred while loading contacts";
      } else if (err.message) {
        errorMessage = err.message;
      }

      setError(errorMessage);

      setLoading(false);
      return { success: false, error: errorMessage };
    } finally {
      setLoading(false);
    }
  }, []);
  return { updateEcardContact, ecardExtend, loading, error };
};
