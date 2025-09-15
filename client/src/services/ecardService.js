import api from "@/utils/api";
import { handleServiceError } from "@/utils/errorHandler";

const BASE_URL = "/api/v1/ecard";

export const updateContactEcard = async (idContactSelected) => {
  try {
    let arrContactSelected = Array.from(idContactSelected);

    const response = await api.post(`${BASE_URL}`, arrContactSelected);

    return response.data;
  } catch (error) {
    handleServiceError(error, "Failed to fetch contacts");
  }
};

export const extendEcard = async (idContactSelected) => {
  try {
    let arrContactSelected = Array.from(idContactSelected);
    console.log("lo", arrContactSelected);
    const response = await api.put(`${BASE_URL}/extend`, arrContactSelected);

    return response.data;
  } catch (error) {
    handleServiceError(error, "Failed to fetch contacts");
  }
};
