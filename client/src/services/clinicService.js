import api from "@/utils/api";
import { handleServiceError } from "@/utils/errorHandler";

const BASE_URL = "/api/v1/clinic";

export const fetchClinics = async (params = {}) => {
  try {
    const response = await api.get(BASE_URL, { params });
    return response.data.data;
  } catch (error) {
    handleServiceError(error, "Failed to fetch clinics");
  }
};

export const fetchActiveClinics = async (params = {}) => {
  try {
    const response = await api.get(`${BASE_URL}/active`, { params });
    return response.data.data;
  } catch (error) {
    handleServiceError(error, "Failed to fetch active clinics");
  }
};

export const fetchClinicById = async (clinicId) => {
  try {
    const response = await api.get(`${BASE_URL}/${clinicId}`);
    return response.data.data;
  } catch (error) {
    handleServiceError(error, `Failed to fetch clinic with ID ${clinicId}`);
  }
};

export const fetchPatientsByClinicId = async (clinicId, params = {}) => {
  try {
    const response = await api.get(`${BASE_URL}/${clinicId}/patients`, {
      params,
    });
    return response.data;
  } catch (error) {
    handleServiceError(error, `Failed to fetch patients for clinic with ID ${clinicId}`);
  }
};

export const addClinic = async (clinicData) => {
  try {
    const response = await api.post(BASE_URL, clinicData);
    return response.data.data;
  } catch (error) {
    handleServiceError(error, "Failed to add clinic");
  }
};

export const updateClinic = async (clinicId, clinicData) => {
  try {
    const response = await api.put(`${BASE_URL}/${clinicId}`, clinicData);
    return response.data.data;
  } catch (error) {
    handleServiceError(error, `Failed to update clinic with ID ${clinicId}`);
  }
};

export const deleteClinic = async (clinicId) => {
  try {
    const response = await api.delete(`${BASE_URL}/${clinicId}`);
    return response.data.data;
  } catch (error) {
    handleServiceError(error, `Failed to delete clinic with ID ${clinicId}`);
  }
};
