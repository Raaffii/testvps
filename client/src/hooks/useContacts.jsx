import { useState, useCallback } from "react";
import { fetchContact, updateContact } from "@/services/contactService";

export const useContacts = () => {
  const [contacts, setContacts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [pagination, setPagination] = useState({
    page: 1,
    pageSize: 10,
    totalPage: 1,
    totalItem: 0,
  });
  const [params, setParams] = useState({ page: 1, limit: 10 });

  // Format contact data consistently
  const formatContactData = useCallback((rawContacts) => {
    return rawContacts.map((contact) => ({
      ...contact,
      cardno: contact.cardno || "N/A",
      status: contact.status || "N/A",
      contact: contact.phonenumber || "N/A",
      course: contact.coursename || "N/A",
      progress:
        contact.courseMaxAttend > 0
          ? (contact.courseAttend / contact.courseMaxAttend) * 100
          : 0,
    }));
  }, []);

  const fetchContacts = useCallback(
    async (overrideParams = {}) => {
      try {
        setLoading(true);
        setError(null);

        const finalParams = { ...params, ...overrideParams };
        const apiParams = {
          ...finalParams,
          ...(finalParams.courseName && { courseName: finalParams.courseName }),
          ...(finalParams.status && { status: finalParams.status }),
          ...(finalParams.cardStatus && { cardStatus: finalParams.cardStatus }),
        };

        const response = await fetchContact(apiParams);

        if (!response || !response.data) {
          throw new Error("Invalid response format from API");
        }

        const formattedContacts = formatContactData(response.data);

        setContacts(formattedContacts);
        setPagination(
          response.pagination || {
            page: 1,
            pageSize: 10,
            totalPage: 1,
            totalItem: 0,
          }
        );

        return {
          success: true,
          data: {
            contacts: formattedContacts,
            pagination: response.pagination,
          },
        };
      } catch (err) {
        console.error("Error fetching contacts:", err);

        let errorMessage = "Failed to fetch contacts";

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
        setContacts([]);
        return { success: false, error: errorMessage };
      } finally {
        setLoading(false);
      }
    },
    [params, formatContactData]
  );

  // Handler functions with built-in fetching
  const onPageChange = useCallback(
    async (page) => {
      const newParams = { ...params, page };
      setParams(newParams);
      return await fetchContacts({ page });
    },
    [params, fetchContacts]
  );

  const onPageSizeChange = useCallback(
    async (limit) => {
      const newParams = { ...params, limit, page: 1 };
      setParams(newParams);
      return await fetchContacts({ limit, page: 1 });
    },
    [params, fetchContacts]
  );

  const onSearch = useCallback(
    async (searchTerm) => {
      const newParams = { ...params, searchTerm, page: 1 };
      setParams(newParams);
      return await fetchContacts({ searchTerm, page: 1 });
    },
    [params, fetchContacts]
  );

  const onFilterChange = useCallback(
    async (filters) => {
      const newParams = {
        ...params,
        courseName: filters.course || null,
        status: filters.status || null,
        cardStatus: filters.cardStatus || null,
        page: 1,
      };
      setParams(newParams);
      return await fetchContacts({
        courseName: filters.course || null,
        status: filters.status || null,
        cardStatus: filters.cardStatus || null,
        page: 1,
      });
    },
    [params, fetchContacts]
  );

  const clearContacts = () => {
    setContacts([]);
    setError(null);
    setLoading(false);
    setPagination({
      page: 1,
      pageSize: 10,
      totalPage: 1,
      totalItem: 0,
    });
    setParams({ page: 1, limit: 10 });
  };

  const refreshContacts = useCallback(async () => {
    return await fetchContacts();
  }, [fetchContacts]);

  const contactUpdate = useCallback(async (data) => {
    try {
      setLoading(true);
      return await updateContact(data);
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
      setContacts([]);
      setLoading(false);
      return { success: false, error: errorMessage };
    } finally {
      setLoading(false);
    }
  }, []);

  return {
    contacts,
    loading,
    error,
    pagination,
    params,
    fetchContacts,
    refreshContacts,
    clearContacts,
    onPageChange,
    onPageSizeChange,
    onSearch,
    onFilterChange,
    setContacts,
    contactUpdate,
    setParams,
  };
};
