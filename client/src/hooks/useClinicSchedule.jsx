import { useState, useCallback } from "react";

import {
  fetchScheduleClinicByid,
  updateScheduleSlot,
  deleteSchedule,
  addClinicSchedule,
} from "@/services/scheduleService";

export const useClinicSchedule = () => {
  const [clinicSchedules, setClinicSchedules] = useState([]);
  const [error, setError] = useState();
  const [clinicScheduleLoading, setClinicScheduleLoading] = useState(false);

  const fetchScheduleById = useCallback(async (clinicId) => {
    setClinicScheduleLoading(true);
    try {
      const detail = await fetchScheduleClinicByid(clinicId);
      setClinicSchedules(detail.data);
      return detail;
    } catch (error) {
      console.error("Error Get Appoipment:", error);

      let errorMessage = "Failed to fetch schedule";
      if (error.response?.status === 403) {
        errorMessage = "You don't have permission to view schedule";
      } else if (error.response?.status === 404) {
        errorMessage = "Contacts not found";
      } else if (error.response?.status >= 500) {
        errorMessage = "Server error occurred while loading schedule";
      } else if (error.message) {
        errorMessage = error.message;
      }

      setError(errorMessage);
      setClinicSchedules([]);
      return { success: false, error: errorMessage };
    } finally {
      setClinicScheduleLoading(false);
    }
  }, []);

  const scheduleSlotUpdate = useCallback(
    async (clinicScheduleId, remainingslot) => {
      try {
        await updateScheduleSlot(clinicScheduleId, remainingslot);
        const updateSchedule = clinicSchedules.map((item) =>
          item.clinicscheduleid === clinicScheduleId
            ? { ...item, slotRemaining: remainingslot }
            : item
        );
        setClinicSchedules(updateSchedule);
      } catch (error) {
        console.error("Error Update Slot:", error);

        let errorMessage = "Failed Update Slot";
        if (error.response?.status === 403) {
          errorMessage = "You don't have permission to update";
        } else if (error.response?.status === 404) {
          errorMessage = "Update Error";
        } else if (error.response?.status >= 500) {
          errorMessage = "Server error occurred while Update The Slot";
        } else if (error.message) {
          errorMessage = error.message;
        }

        setError(errorMessage);

        return { success: false, error: errorMessage };
      }
    },
    [clinicSchedules]
  );

  const deleteScheduleById = useCallback(
    async (id) => {
      try {
        await deleteSchedule(id);

        const updatedContacts = clinicSchedules.filter(
          (clinic) => clinic.clinicscheduleid !== id
        );
        setClinicSchedules(updatedContacts);
      } catch (error) {
        console.error("Error Delete Schedule:", error);

        let errorMessage = "Failed to fetch schedule";
        if (error.response?.status === 403) {
          errorMessage = "You don't have permission to delete schedule";
        } else if (error.response?.status === 404) {
          errorMessage = "Delete No found";
        } else if (error.response?.status >= 500) {
          errorMessage = "Server error occurred while loading schedule";
        } else if (error.message) {
          errorMessage = error.message;
        }

        setError(errorMessage);

        return { success: false, error: errorMessage };
      }
    },
    [clinicSchedules]
  );

  const addNewClinicSchedule = useCallback(async (clinicId, newSchedule) => {
    try {
      await addClinicSchedule(clinicId, newSchedule);
    } catch (error) {
      console.error("Error Delete Schedule:", error);

      let errorMessage = "Failed to add schedule";
      if (error.response?.status === 403) {
        errorMessage = "You don't have permission to delete schedule";
      } else if (error.response?.status === 404) {
        errorMessage = "Delete No found";
      } else if (error.response?.status >= 500) {
        errorMessage = "Server error occurred while loading schedule";
      } else if (error.message) {
        errorMessage = error.message;
      }

      setError(errorMessage);

      return { success: false, error: errorMessage };
    }
  }, []);

  return {
    clinicSchedules,
    clinicScheduleLoading,
    error,
    fetchScheduleById,
    scheduleSlotUpdate,
    deleteScheduleById,
    addNewClinicSchedule,
  };
};
