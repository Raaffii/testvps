import { useState, useCallback } from "react";
import {
  addAppointment,
  getAppointmentByClinicId,
  deleteAppointmentByClinicId,
  putDescription,
  deleteAppointmentByAppointmentId,
} from "@/services/appointmentsService";

export const useAppointment = () => {
  const [appointment, setAppointment] = useState([]);
  const [error, setError] = useState();
  const [loading, setLoading] = useState();

  const fetchAppointmentByClinicId = useCallback(async (clinicId) => {
    try {
      if (!clinicId) {
        return;
      }
      setLoading(true);
      const detail = await getAppointmentByClinicId(clinicId);
      console.log("fetch appointment: ", detail);
      setAppointment(detail.data);
    } catch (error) {
      console.error("Error Fetch Appointment:", error);

      let errorMessage = "Failed to fetcg appointment";
      if (error.response?.status === 403) {
        errorMessage = "You don't have permission to fetch appointment";
      } else if (error.response?.status === 404) {
        errorMessage = "Appointment not found";
      } else if (error.response?.status >= 500) {
        errorMessage = "Server error occurred while loading appointment";
      } else if (error.message) {
        errorMessage = error.message;
      }

      setError(errorMessage);
      setAppointment([]);
      return { success: false, error: errorMessage };
    } finally {
      setLoading(false);
    }
  }, []);

  const createAddApointment = useCallback(
    async (scheduleId, clientId, startTime, finishTime) => {
      try {
        setLoading(true);
        await addAppointment(scheduleId, clientId, startTime, finishTime);
      } catch (error) {
        console.error("Error Add Appointment:", error);

        let errorMessage = "Failed to add appointment";
        if (error.response?.status === 403) {
          errorMessage = "You don't have permission to add appointment";
        } else if (error.response?.status === 404) {
          errorMessage = "Appointment not found";
        } else if (error.response?.status >= 500) {
          errorMessage = "Server error occurred while loading appointment";
        } else if (error.message) {
          errorMessage = error.message;
        }

        setError(errorMessage);
        setAppointment([]);
        return { success: false, error: errorMessage };
      } finally {
        setLoading(false);
      }
    },
    []
  );

  const deleteAppointmentByidClinic = useCallback(async (clinicId) => {
    try {
      setLoading(true);
      await deleteAppointmentByClinicId(clinicId);
    } catch (error) {
      console.error("Error Delete Appointment:", error);

      let errorMessage = "Failed to delete appointment";
      if (error.response?.status === 403) {
        errorMessage = "You don't have permission to delete appointment";
      } else if (error.response?.status === 404) {
        errorMessage = "Delete No found";
      } else if (error.response?.status >= 500) {
        errorMessage = "Server error occurred while loading appointment";
      } else if (error.message) {
        errorMessage = error.message;
      }

      setError(errorMessage);

      return { success: false, error: errorMessage };
    } finally {
      setLoading(false);
    }
  }, []);

  const deleteByidAppointment = useCallback(
    async (appointmentId) => {
      try {
        setLoading(true);
        await deleteAppointmentByAppointmentId(appointmentId);
        const newAppointment = appointment.filter(
          (item) => item.clientapptschid !== appointmentId
        );
        setAppointment(newAppointment);
      } catch (error) {
        console.error("Error Get Delete:", error);
        console.error("Error Delete Appointment:", error);

        let errorMessage = "Failed to delete appointment";
        if (error.response?.status === 403) {
          errorMessage = "You don't have permission to delete appointment";
        } else if (error.response?.status === 404) {
          errorMessage = "Delete No found";
        } else if (error.response?.status >= 500) {
          errorMessage = "Server error occurred while loading appointment";
        } else if (error.message) {
          errorMessage = error.message;
        }

        setError(errorMessage);

        return { success: false, error: errorMessage };
      } finally {
        setLoading(false);
      }
    },
    [appointment]
  );

  const putAppointmentDescription = useCallback(
    async (clientId, clientappschId, description) => {
      try {
        setLoading(true);
        await putDescription(clientId, clientappschId, description);
      } catch (error) {
        console.error("Put Description:", error);

        let errorMessage = "Failed to put description";
        if (error.response?.status === 403) {
          errorMessage = "You don't have permission to put description";
        } else if (error.response?.status === 404) {
          errorMessage = "Appointment not found";
        } else if (error.response?.status >= 500) {
          errorMessage = "Server error occurred while loading appointment";
        } else if (error.message) {
          errorMessage = error.message;
        }

        setError(errorMessage);
        setAppointment([]);
        return { success: false, error: errorMessage };
      } finally {
        setLoading(false);
      }
    },
    []
  );

  return {
    appointment,
    appointmentLoading: loading,
    appointmentError: error,
    fetchAppointmentByClinicId,
    createAddApointment,
    deleteAppointmentByidClinic,
    putAppointmentDescription,
    deleteByidAppointment,
  };
};
