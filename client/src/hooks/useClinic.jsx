import { useState, useCallback } from "react";
import {
  fetchClinics,
  fetchActiveClinics,
  fetchClinicById,
  addClinic,
  updateClinic,
  deleteClinic,
  fetchPatientsByClinicId,
} from "@/services/clinicService";
import { formatDateTime } from "@/utils";

export const useClinic = () => {
  const [clinics, setClinics] = useState([]);
  const [clinic, setClinic] = useState(null);
  const [clinicId, setClinicId] = useState(null);
  const [patients, setPatients] = useState([]);
  const [pagination, setPagination] = useState({
    page: 1,
    pageSize: 10,
    totalPage: 1,
    totalItem: 0,
  });
  const [loading, setLoading] = useState(false);
  const [patientsLoading, setPatientsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [params, setParams] = useState({ page: 1, limit: 10 });

  // Format clinic data consistently
  const formatClinicData = useCallback((rawClinics) => {
    if (!Array.isArray(rawClinics)) {
      return [];
    }
    return rawClinics.map((clinic) => ({
      ...clinic,
      id: clinic.clinicid,
      name: clinic.clinicname || "",
      active: clinic.active || 0,
      enteredDate: formatDateTime(clinic.entereddate),
    }));
  }, []);

  // Format patient data consistently
  const formatPatientData = useCallback((rawPatients) => {
    if (!Array.isArray(rawPatients)) {
      return [];
    }
    return rawPatients.map((patient) => ({
      ...patient,
      id: patient.contactid,
      name: patient.name || "",
      cardNumber: patient.cardno || "",
      email: patient.emailaddress || "",
      phone: patient.phonenumber || "",
      paymentPlanId: patient.payplanid,
      treatmentAmount: patient.treatmentamt || "0.00",
      treatmentLength: patient.treatmentlen || 0,
      subsidyAmount: patient.subsidyamt || "0.00",
      numberOfMonthlyInstallments: patient.noofmthinstal || 0,
      startDay: patient.startday,
      startMonth: patient.startmthnum,
      startYear: patient.startyear,
      firstInstallmentAmount: patient.instoneamt || "0.00",
      monthlyInstallmentAmount: patient.instmthlyamt || "0.00",
      lastInstallmentAmount: patient.instlastamt || "0.00",
    }));
  }, []);

  const fetchClinicsData = useCallback(
    async (requestParams = {}) => {
      try {
        setLoading(true);
        setError(null);

        const response = await fetchClinics(requestParams);

        if (!response) {
          throw new Error("Invalid response format from API");
        }

        const formattedClinics = formatClinicData(response);
        setClinics(formattedClinics);

        return { success: true, data: formattedClinics };
      } catch (err) {
        console.error("Error fetching clinics:", err);

        let errorMessage = "Failed to load clinics";

        // The service layer now handles network errors, so we mainly handle the error message
        if (typeof err === "string") {
          errorMessage = err;
        } else if (err.message) {
          errorMessage = err.message;
        } else if (err.response?.status === 403) {
          errorMessage = "You don't have permission to access clinics";
        } else if (err.response?.status === 404) {
          errorMessage = "Clinics not found";
        } else if (err.response?.status >= 500) {
          errorMessage = "Server error. Please try again later.";
        }

        setError(errorMessage);
        setClinics([]);

        return { success: false, error: errorMessage };
      } finally {
        setLoading(false);
      }
    },
    [formatClinicData]
  );

  const fetchActiveClinicsData = useCallback(
    async (requestParams = {}) => {
      try {
        setLoading(true);
        setError(null);

        const response = await fetchActiveClinics(requestParams);

        if (!response) {
          throw new Error("Invalid response format from API");
        }

        const formattedClinics = formatClinicData(response);
        setClinics(formattedClinics);

        return { success: true, data: formattedClinics };
      } catch (err) {
        console.error("Error fetching active clinics:", err);

        let errorMessage = "Failed to load clinics";

        // The service layer now handles network errors, so we mainly handle the error message
        if (typeof err === "string") {
          errorMessage = err;
        } else if (err.message) {
          errorMessage = err.message;
        } else if (err.response?.status === 403) {
          errorMessage = "You don't have permission to access clinics";
        } else if (err.response?.status === 404) {
          errorMessage = "Clinics not found";
        } else if (err.response?.status >= 500) {
          errorMessage = "Server error. Please try again later.";
        }

        setError(errorMessage);
        setClinics([]);

        return { success: false, error: errorMessage };
      } finally {
        setLoading(false);
      }
    },
    [formatClinicData]
  );

  // New function to fetch patients by clinic ID
  const getPatientsByClinicId = useCallback(
    async (targetClinicId, requestParams = {}) => {
      const currentClinicId = targetClinicId || clinicId;

      if (!currentClinicId) {
        const errorMessage = "No clinic ID provided";
        console.error(errorMessage);
        setError(errorMessage);
        return { success: false, error: errorMessage };
      }

      try {
        setPatientsLoading(true);
        setError(null);

        const finalParams = {
          page: params.page,
          limit: params.limit,
          searchTerm: searchTerm,
          ...requestParams,
        };

        const response = await fetchPatientsByClinicId(
          currentClinicId,
          finalParams
        );

        if (!response || !response.data) {
          throw new Error("Invalid response format from API");
        }

        const formattedPatients = formatPatientData(response.data.data);
        setPatients(formattedPatients);
        setPagination(response.data.pagination);

        return {
          success: true,
          data: formattedPatients,
          pagination: response.data.pagination,
        };
      } catch (err) {
        console.error("Error fetching patients for clinic:", err);

        let errorMessage = `Failed to load patients for clinic`;

        // Handle different error scenarios
        if (typeof err === "string") {
          errorMessage = err;
        } else if (err.message) {
          errorMessage = err.message;
        } else if (err.response?.status === 403) {
          errorMessage =
            "You don't have permission to access patients for this clinic";
        } else if (err.response?.status === 404) {
          errorMessage =
            "Clinic not found or no patients found for this clinic";
        } else if (err.response?.status >= 500) {
          errorMessage = "Server error. Please try again later.";
        }

        setError(errorMessage);
        setPatients([]);
        setPagination(null);

        return { success: false, error: errorMessage };
      } finally {
        setPatientsLoading(false);
      }
    },
    [formatPatientData, params, searchTerm, clinicId]
  );

  const getClinicById = async (targetClinicId) => {
    if (!targetClinicId) {
      console.error("No clinic ID provided");
      setError("No clinic ID provided");
      return { success: false, error: "No clinic ID provided" };
    }

    try {
      setLoading(true);
      setError(null);
      setClinic(null);

      const response = await fetchClinicById(targetClinicId);

      if (!response) {
        throw new Error("No data received from server");
      }

      // Format the clinic data consistently
      const formattedClinic = {
        ...response,
        id: response.clinicid,
        name: response.clinicname || "",
        active: response.active || 0,
        enteredDate: formatDateTime(response.entereddate),
      };

      setClinic(formattedClinic);

      return { success: true, data: formattedClinic };
    } catch (err) {
      console.error("Error fetching clinic:", err);

      let errorMessage = "Failed to load clinic";

      // The service layer now handles network errors, so we mainly handle the error message
      if (typeof err === "string") {
        errorMessage = err;
      } else if (err.message) {
        errorMessage = err.message;
      } else if (err.response?.status === 404) {
        errorMessage = "Clinic not found";
      } else if (err.response?.status === 403) {
        errorMessage = "You don't have permission to access this clinic";
      }

      setError(errorMessage);
      setClinic(null);

      return { success: false, error: errorMessage };
    } finally {
      setLoading(false);
    }
  };

  const createClinic = useCallback(
    async (clinicData) => {
      try {
        setIsSubmitting(true);
        setError(null);

        const response = await addClinic(clinicData);
        await fetchActiveClinicsData();

        if (!response) {
          throw new Error("No response received from server");
        }

        return { success: true, data: response };
      } catch (err) {
        console.error("Error creating clinic:", err);

        let errorMessage = "Failed to create clinic";

        // The service layer now handles network errors, so we mainly handle the error message
        if (typeof err === "string") {
          errorMessage = err;
        } else if (err.message) {
          errorMessage = err.message;
        } else if (err.response?.status === 400) {
          errorMessage = "Invalid clinic data provided";
        } else if (err.response?.status === 403) {
          errorMessage = "You don't have permission to create clinics";
        } else if (err.response?.status === 409) {
          errorMessage = "Clinic with this name already exists";
        }

        setError(errorMessage);

        return { success: false, error: errorMessage };
      } finally {
        setIsSubmitting(false);
      }
    },
    [fetchActiveClinicsData]
  );

  const editClinic = useCallback(
    async (targetClinicId, clinicData) => {
      if (!targetClinicId) {
        const errorMessage = "No clinic ID provided";
        setError(errorMessage);
        return { success: false, error: errorMessage };
      }

      try {
        setIsSubmitting(true);
        setError(null);

        const response = await updateClinic(targetClinicId, clinicData);
        await fetchActiveClinicsData();

        if (!response) {
          throw new Error("No response received from server");
        }

        return { success: true, data: response };
      } catch (err) {
        console.error("Error updating clinic:", err);

        let errorMessage = "Failed to update clinic";

        // The service layer now handles network errors, so we mainly handle the error message
        if (typeof err === "string") {
          errorMessage = err;
        } else if (err.message) {
          errorMessage = err.message;
        } else if (err.response?.status === 400) {
          errorMessage = "Invalid clinic data provided";
        } else if (err.response?.status === 403) {
          errorMessage = "You don't have permission to update this clinic";
        } else if (err.response?.status === 404) {
          errorMessage = "Clinic not found";
        } else if (err.response?.status === 409) {
          errorMessage = "Clinic with this name already exists";
        }

        setError(errorMessage);

        return { success: false, error: errorMessage };
      } finally {
        setIsSubmitting(false);
      }
    },
    [fetchActiveClinicsData]
  );

  const removeClinic = useCallback(
    async (targetClinicId) => {
      if (!targetClinicId) {
        const errorMessage = "No clinic ID provided";
        setError(errorMessage);
        return { success: false, error: errorMessage };
      }

      try {
        setIsSubmitting(true);
        setError(null);

        await deleteClinic(targetClinicId);
        await fetchActiveClinicsData();

        return { success: true };
      } catch (err) {
        console.error("Error deleting clinic:", err);

        let errorMessage = "Failed to delete clinic";

        // The service layer now handles network errors, so we mainly handle the error message
        if (typeof err === "string") {
          errorMessage = err;
        } else if (err.message) {
          errorMessage = err.message;
        } else if (err.response?.status === 403) {
          errorMessage = "You don't have permission to delete this clinic";
        } else if (err.response?.status === 404) {
          errorMessage = "Clinic not found";
        } else if (err.response?.status === 409) {
          errorMessage =
            "Cannot delete clinic as it's being used or has active payment plans";
        }

        setError(errorMessage);

        return { success: false, error: errorMessage };
      } finally {
        setIsSubmitting(false);
      }
    },
    [fetchActiveClinicsData]
  );

  const onPageChange = useCallback(
    async (newPage) => {
      const newParams = { ...params, page: newPage };
      setParams(newParams);

      if (clinicId) {
        return await getPatientsByClinicId(clinicId, newParams);
      }
    },
    [params, getPatientsByClinicId, clinicId]
  );

  const onPageSizeChange = useCallback(
    async (newPageSize) => {
      const newParams = { page: 1, limit: newPageSize };
      setParams(newParams);

      if (clinicId) {
        return await getPatientsByClinicId(clinicId, newParams);
      }
    },
    [getPatientsByClinicId, clinicId]
  );

  const onSearch = useCallback(
    async (newSearchTerm) => {
      setSearchTerm(newSearchTerm);
      const newParams = { ...params, page: 1 };
      setParams(newParams);

      if (clinicId) {
        return await getPatientsByClinicId(clinicId, {
          ...newParams,
          searchTerm: newSearchTerm,
        });
      }
    },
    [params, getPatientsByClinicId, clinicId]
  );

  const clearError = useCallback(() => {
    setError(null);
  }, []);

  const resetClinics = useCallback(() => {
    setClinics([]);
    setClinic(null);
    setClinicId(null);
    setPatients([]);
    setPagination(null);
    setError(null);
    setLoading(false);
    setIsSubmitting(false);
    setSearchTerm("");
    setParams({ page: 1, limit: 10 });
  }, []);

  const clearPatients = useCallback(() => {
    setPatients([]);
    setPagination(null);
  }, []);

  const resetPagination = useCallback(() => {
    setParams({ page: 1, limit: 10 });
    setSearchTerm("");
  }, []);

  return {
    // State
    clinics,
    clinic,
    clinicId,
    patients,
    pagination,
    patientsLoading,
    loading,
    error,
    isSubmitting,
    searchTerm,
    params,

    // Existing functions
    fetchClinicsData,
    fetchActiveClinicsData,
    getClinicById,
    getPatientsByClinicId,
    createClinic,
    editClinic,
    removeClinic,
    clearError,
    resetClinics,
    clearPatients,

    // Updated pagination and search functions
    onPageChange,
    onPageSizeChange,
    onSearch,
    resetPagination,
    setClinicId,
  };
};
