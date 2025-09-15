import api from "@/utils/api";
import { handleServiceError } from "@/utils/errorHandler";

const BASE_URL = "/api/v1/appointment";

export const addAppointment = async (
  scheduleId,
  contactId,
  eventDate,
  finishTime
) => {
  try {
    const scheduleAndContactId = {
      scheduleId: scheduleId,
      contactId: contactId,
      eventDate: eventDate,
      finishTime: finishTime,
    };
    const response = await api.post(`${BASE_URL}`, scheduleAndContactId);
    return response.data;
  } catch (error) {
    handleServiceError(error, "Failed to add clinic");
  }
};

export const getAppointmentByClinicId = async (scheduleId) => {
  try {
    const response = await api.get(`${BASE_URL}/schedule/${scheduleId}`);
    return response.data;
  } catch (error) {
    handleServiceError(error, "Failed to add clinic");
  }
};

export const putDescription = async (clientId, appointmentId, description) => {
  try {
    const data = { clientId, appointmentId, description };
    const response = await api.put(
      `${BASE_URL}/description/${appointmentId}`,
      data
    );
    return response.data;
  } catch (err) {
    handleServiceError(err, "Failed to update Schedule Slot");
  }
};

export const deleteAppointmentByClinicId = async (scheduleId) => {
  try {
    const response = await api.delete(`${BASE_URL}/schedule/${scheduleId}`);
    return response.data;
  } catch (error) {
    handleServiceError(error, "Failed to delete clinic");
  }
};

export const deleteAppointmentByAppointmentId = async (appointmentId) => {
  try {
    const response = await api.delete(`${BASE_URL}/${appointmentId}`);
    return response.data;
  } catch (error) {
    handleServiceError(error, "Failed to delete clinic");
  }
};
