import api from "@/utils/api";
import { handleServiceError } from "@/utils/errorHandler";

const BASE_URL = "/api/v1/schedule";

export const addClinicSchedule = async (clinicId, clinicSchedule) => {
  try {
    const data = { clinicId: clinicId, clinicSchedule: clinicSchedule };

    const response = await api.post(`${BASE_URL}`, data);
    return response.data;
  } catch (error) {
    handleServiceError(error, "Failed to add clinic");
  }
};

export const deleteSchedule = async (scheduleId) => {
  try {
    const response = await api.delete(`${BASE_URL}/${scheduleId}`);
    return response.data;
  } catch (error) {
    handleServiceError(error, "Failed to delete clinic");
  }
};

export const updateScheduleSlot = async (id, slot) => {
  try {
    const data = { slot: slot };
    const response = await api.put(`${BASE_URL}/slot/${id}`, data);
    return response.data;
  } catch (err) {
    handleServiceError(err, "Failed to update Schedule Slot");
  }
};

export const fetchScheduleClinicByid = async (clinicId) => {
  try {
    const response = await api.get(`${BASE_URL}/${clinicId}`);
    return response.data;
  } catch (error) {
    handleServiceError(error, `Failed to fetch clinic with ID ${clinicId}`);
  }
};
