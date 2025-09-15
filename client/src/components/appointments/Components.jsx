import { useDroppable } from "@dnd-kit/core";
import PropTypes from "prop-types";

export const Components = ({
  event,
  setModalDetail,
  setSelectedSchedule,
  fetchAppointmentByClinicId,
}) => {
  const { setNodeRef, isOver } = useDroppable({
    id: event.idschedule,
    data: {
      remainingslot: event.scheduleRemainingSlot,
      originslot: event.scheduleOriginSlot,
      defaultduration: event.clinicdefaultduration,
      clinicid: event.clinicid,
      date: event.start,
      starttime: event.startTime,
    },
  });

  const handleDetail = async () => {
    setSelectedSchedule(event);
    fetchAppointmentByClinicId(event?.idschedule);
    setModalDetail(true);
  };

  return (
    <>
      <div
        className={`grid grid-rows-3 bg-none z-2 absolute ${isOver && "z-40"} `}
        onClick={handleDetail}>
        <div
          ref={setNodeRef}
          className={`p-1 mt-1 rounded-e-lg text-primary border-l-4 border-primary ${
            event.scheduleRemainingSlot === 0 ? "bg-red-500" : "bg-blue-300"
          } transition-all duration-300 ease-in-out transform hover:-translate-y-1 hover:rotate-1 hover:bg-blue-500 hover:text-white   ${
            isOver ? "bg-gray-400 border-dashed" : ""
          }`}>
          <div>
            {isOver ? (
              <h3 className='font-semibold text-gray-800 text-base truncate'>
                Drop Here
              </h3>
            ) : (
              <p className='text-sm text-gray-500 '>
                <span className='font-medium text-blue-600'>
                  Slot:{event.scheduleRemainingSlot}
                </span>
              </p>
            )}
          </div>
        </div>{" "}
      </div>
    </>
  );
};
Components.propTypes = {
  event: PropTypes.object.isRequired,
  setModalDetail: PropTypes.func.isRequired,
  setSelectedSchedule: PropTypes.func.isRequired,
  fetchAppointmentByClinicId: PropTypes.func,
};
