import { LoaderCircle, Trash2, Users, Save, Check } from "lucide-react";
import { Button } from "../ui/button";
import PropTypes from "prop-types";
import { PatientListSkeleton } from ".";

export const PatientList = ({
  appointment,
  appointmentLoading,
  remainingSlot,
  description,
  loading,
  saved,
  handleChange,
  handleDeletePatientAppointment,
  handleSaveDescription,
  selectedSchedule,
}) => {
  return (
    <div className="bg-white border border-gray-200 rounded-xl shadow-sm">
      {/* Header */}
      <div className="p-4 border-b border-gray-200">
        <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-2">
          <div className="flex items-center gap-2">
            <h3 className="text-base sm:text-lg font-semibold text-gray-800">
              Registered Patients
            </h3>
            {appointmentLoading && (
              <LoaderCircle className="animate-spin w-4 h-4" />
            )}
          </div>
          <div className="flex items-center gap-1 text-sm">
            <Users className="w-4 h-4 text-gray-500" />
            <span className="text-gray-600">Remaining slots:</span>
            <span className="font-semibold text-primary">{remainingSlot}</span>
          </div>
        </div>
      </div>

      {/* Patient List */}
      <div className="max-h-64 overflow-y-auto">
        {appointmentLoading ? (
          <div className="p-4">
            <PatientListSkeleton />
          </div>
        ) : appointment?.length > 0 ? (
          <div className="divide-y divide-gray-100">
            {appointment.map((item, index) => (
              <div
                key={index}
                className="p-3 sm:p-4 hover:bg-gray-50 transition-colors"
              >
                <div className="flex flex-col sm:flex-row gap-3">
                  {/* Patient Info */}
                  <div className="flex-1 space-y-2">
                    <div className="flex items-center gap-2">
                      <span className="inline-flex items-center justify-center w-6 h-6 bg-primary/10 text-primary text-xs font-medium rounded-full">
                        {index + 1}
                      </span>
                      <span className="font-medium text-gray-900 text-sm sm:text-base">
                        {item.name}
                      </span>
                    </div>

                    {/* Notes Input */}
                    <div className="relative">
                      <input
                        type="text"
                        className="w-full p-2 text-sm border-b-2 border-gray-200 focus:border-primary outline-none transition-colors bg-transparent placeholder-gray-400"
                        placeholder="Add notes or description..."
                        name="description"
                        value={description[index]?.desc ?? ""}
                        onChange={(e) =>
                          handleChange(
                            e,
                            index,
                            item.clientid,
                            item.clientapptschid
                          )
                        }
                      />
                    </div>
                  </div>

                  {/* Time and Actions */}
                  <div className="flex items-center justify-between sm:flex-col sm:items-end gap-2">
                    <div className="text-xs sm:text-sm text-gray-600">
                      <span className="hidden sm:inline">Est. time: </span>
                      <span className="font-semibold">
                        {item.starttime?.slice(0, 5)?.replace(":", ".")}
                      </span>
                    </div>

                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() =>
                        handleDeletePatientAppointment(
                          item.clientapptschid,
                          selectedSchedule.idschedule,
                          item.name
                        )
                      }
                      className="h-8 w-8 p-0 text-red-600 hover:text-red-700 hover:bg-red-50"
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="p-8 text-center text-gray-500">
            <Users className="w-12 h-12 mx-auto mb-2 text-gray-300" />
            <p className="text-sm">No patients registered yet</p>
          </div>
        )}
      </div>

      {/* Save Notes Button */}
      {appointment?.length > 0 && (
        <div className="p-4 border-t border-gray-200">
          <Button
            onClick={handleSaveDescription}
            disabled={loading || saved}
            variant={saved ? "outline" : "default"}
            size="sm"
            className="w-full sm:w-auto"
          >
            {loading ? (
              <>
                <LoaderCircle className="animate-spin w-4 h-4 mr-2" />
                Saving...
              </>
            ) : saved ? (
              <>
                <Check className="w-4 h-4 mr-2" />
                Saved
              </>
            ) : (
              <>
                <Save className="w-4 h-4 mr-2" />
                Save Notes
              </>
            )}
          </Button>
        </div>
      )}
    </div>
  );
};

PatientList.propTypes = {
  appointment: PropTypes.arrayOf(
    PropTypes.shape({
      clientid: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
      clientapptschid: PropTypes.oneOfType([
        PropTypes.string,
        PropTypes.number,
      ]),
      name: PropTypes.string,
      starttime: PropTypes.string,
    })
  ).isRequired,
  appointmentLoading: PropTypes.bool.isRequired,
  remainingSlot: PropTypes.oneOfType([PropTypes.string, PropTypes.number])
    .isRequired,
  description: PropTypes.arrayOf(
    PropTypes.shape({
      clientId: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
      desc: PropTypes.string,
      appointmentId: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
    })
  ).isRequired,
  loading: PropTypes.bool.isRequired,
  saved: PropTypes.bool.isRequired,
  handleChange: PropTypes.func.isRequired,
  handleDeletePatientAppointment: PropTypes.func.isRequired,
  handleSaveDescription: PropTypes.func.isRequired,
  selectedSchedule: PropTypes.shape({
    idschedule: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
  }).isRequired,
};
