import api from "@/utils/api";
import { handleServiceError } from "@/utils/errorHandler";

const BASE_URL = "/api/v1/contact";

export const fetchContact = async (params = {}) => {
  try {
    const response = await api.get(BASE_URL, { params });
    return response.data;
  } catch (error) {
    handleServiceError(error, "Failed to fetch contacts");
  }
};

export const updateContact = async (data) => {
  try {
    const response = await api.put(`${BASE_URL}`, data);

    return response.data;
  } catch (error) {
    handleServiceError(error, "Failed to fetch contacts");
  }
};

export const updateContactStatus = async (idContact) => {
  try {
    console.log("cococ", idContact);
    const response = await api.put(
      `${BASE_URL}/contactstatusupdate/${idContact}`
    );
    return response.data;
  } catch (error) {
    handleServiceError(error, "Failed to fetch contacts");
  }
};
