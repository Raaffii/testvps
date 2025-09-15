import { AlertTriangle, Clock, Hospital, Trash2, X } from "lucide-react";
import { Button } from "../ui/button";
import { useState, useEffect } from "react";
import PropTypes from "prop-types";
import toast from "react-hot-toast";
import { PatientList } from ".";

export const ModalDetailDate = ({
  selectedSchedule,
  appointment,
  setModalDetail,
  deleteScheduleById,
  deleteAppointmentByidClinic,
  putAppointmentDescription,
  deleteByidAppointment,
  scheduleSlotUpdate,
  appointmentLoading,
}) => {
  const [remainingSlot, setRemainingSlot] = useState(
    selectedSchedule.scheduleRemainingSlot
  );
  const [description, setDescription] = useState([
    { clientId: "", desc: "", appointmentId: "" },
  ]);
  const [loading, setLoading] = useState(false);
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (appointment?.length > 0) {
      setDescription(
        appointment.map((p) => ({
          clientId: p.clientId,
          desc: p.description || "",
        }))
      );
    }
  }, [appointment]);

  // Format date for display
  const formatDisplayDate = (date) => {
    if (!date) return "No date";
    return date.toLocaleDateString("en-US", {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  const handleDelete = async (id) => {
    if (
      !window.confirm(
        "Are you sure you want to delete this entire schedule? This will remove all appointments and cannot be undone."
      )
    ) {
      return;
    }

    try {
      setLoading(true);
      await deleteAppointmentByidClinic(id);
      await deleteScheduleById(id);
      setModalDetail(false);
      toast.success("Schedule deleted successfully");
    } catch (error) {
      console.error("Delete Failed:", error);
      setError("Failed to delete schedule. Please try again.");
      toast.error("Failed to delete schedule");
    } finally {
      setLoading(false);
    }
  };

  const handleSaveDescription = async () => {
    try {
      setLoading(true);
      setError("");

      if (appointment?.length === 0) {
        throw new Error("No appointments to save");
      }

      const clientappschid = appointment[0].clientapptschid;
      const clientId = appointment[0].clientid;

      await putAppointmentDescription(clientId, clientappschid, description);
      setSaved(true);
      toast.success("Notes saved successfully");
    } catch (error) {
      console.error("Save description Failed:", error);
      setError("Failed to save notes. Please try again.");
      toast.error("Failed to save notes");
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e, index, clientid, appointmentid) => {
    setSaved(false);
    setError("");
    setDescription((prev) =>
      prev.map((item, i) =>
        i === index
          ? {
              ...item,
              clientId: clientid,
              desc: e.target.value,
              appointmentId: appointmentid,
            }
          : item
      )
    );
  };

  const handleDeletePatientAppointment = async (
    clientapptschid,
    idschedule,
    patientName
  ) => {
    if (
      !window.confirm(
        `Are you sure you want to remove ${patientName} from this appointment? This will free up one slot and cannot be undone.`
      )
    ) {
      return;
    }

    try {
      await deleteByidAppointment(clientapptschid);
      await scheduleSlotUpdate(idschedule, remainingSlot + 1);
      setRemainingSlot(remainingSlot + 1);
      toast.success("Patient appointment removed");
    } catch (error) {
      console.error("Delete patient appointment failed:", error);
      toast.error("Failed to remove patient appointment");
    }
  };

  // Close modal handler
  const handleCloseModal = () => {
    if (!saved && description.some((d) => d.desc.trim())) {
      // Show confirmation if there are unsaved changes
      if (
        window.confirm(
          "You have unsaved changes. Are you sure you want to close?"
        )
      ) {
        setModalDetail(false);
      }
    } else {
      setModalDetail(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-40 p-4">
      <div className="bg-white rounded-2xl shadow-lg max-w-2xl w-full max-h-[90vh] overflow-hidden flex flex-col">
        {/* Header */}
        <div className="p-4 sm:p-6 border-b border-gray-200">
          <div className="flex justify-between items-start">
            <div>
              <h2 className="text-xl sm:text-2xl font-bold text-gray-800">
                Schedule Details
              </h2>
              <p className="text-sm sm:text-base text-gray-600 mt-1">
                {formatDisplayDate(selectedSchedule.start)}
              </p>
            </div>
            <Button
              variant="ghost"
              size="sm"
              onClick={handleCloseModal}
              className="h-8 w-8 p-0"
            >
              <X className="w-4 h-4" />
            </Button>
          </div>
        </div>

        {/* Content - Scrollable */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-4">
          {/* Error Display */}
          {error && (
            <div className="flex items-center gap-2 p-3 bg-red-50 border border-red-200 rounded-lg text-red-700">
              <AlertTriangle className="h-4 w-4 flex-shrink-0" />
              <span className="text-sm">{error}</span>
            </div>
          )}

          {/* Clinic Info Card */}
          <div className="p-4 bg-white border border-gray-200 rounded-xl shadow-sm">
            <div className="flex items-start gap-3">
              <div className="flex items-center justify-center w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-primary/10 flex-shrink-0">
                <Hospital className="w-5 h-5 sm:w-6 sm:h-6 text-primary" />
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-sm sm:text-base text-gray-900 font-medium">
                  {selectedSchedule.title}
                </p>
                <p className="text-xs sm:text-sm text-gray-600 mt-1">
                  {selectedSchedule.clinicaddress}
                </p>
                {selectedSchedule.clinicdefaultduration && (
                  <div className="flex items-center gap-1 mt-2">
                    <Clock className="w-3 h-3 text-gray-500" />
                    <span className="text-xs text-gray-500">
                      {selectedSchedule.clinicdefaultduration} min per
                      appointment
                    </span>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Patient List Component */}
          <PatientList
            appointment={appointment}
            appointmentLoading={appointmentLoading}
            remainingSlot={remainingSlot}
            description={description}
            loading={loading}
            saved={saved}
            handleChange={handleChange}
            handleDeletePatientAppointment={handleDeletePatientAppointment}
            handleSaveDescription={handleSaveDescription}
            selectedSchedule={selectedSchedule}
          />
        </div>

        {/* Footer */}
        <div className="p-4 sm:p-6 border-t border-gray-200 bg-gray-50">
          <div className="flex flex-col sm:flex-row gap-3 sm:justify-end">
            <Button
              variant="destructive"
              disabled={loading}
              onClick={() => handleDelete(selectedSchedule.idschedule)}
              className="w-full sm:w-auto"
            >
              <Trash2 className="w-4 h-4 mr-2" />
              Delete Schedule
            </Button>

            <Button
              onClick={handleCloseModal}
              variant="outline"
              disabled={loading}
              className="w-full sm:w-auto"
            >
              Close
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

ModalDetailDate.propTypes = {
  selectedSchedule: PropTypes.shape({
    scheduleRemainingSlot: PropTypes.oneOfType([
      PropTypes.string,
      PropTypes.number,
    ]),
    start: PropTypes.object,
    title: PropTypes.string,
    clinicaddress: PropTypes.string,
    clinicdefaultduration: PropTypes.oneOfType([
      PropTypes.string,
      PropTypes.number,
    ]),
    idschedule: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
  }).isRequired,
  appointment: PropTypes.arrayOf(
    PropTypes.shape({
      clientId: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
      clientid: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
      clientapptschid: PropTypes.oneOfType([
        PropTypes.string,
        PropTypes.number,
      ]),
      name: PropTypes.string,
      starttime: PropTypes.string,
      description: PropTypes.string,
    })
  ).isRequired,
  setModalDetail: PropTypes.func.isRequired,
  deleteScheduleById: PropTypes.func.isRequired,
  deleteAppointmentByidClinic: PropTypes.func.isRequired,
  putAppointmentDescription: PropTypes.func.isRequired,
  deleteByidAppointment: PropTypes.func.isRequired,
  scheduleSlotUpdate: PropTypes.func.isRequired,
  appointmentLoading: PropTypes.bool.isRequired,
};
