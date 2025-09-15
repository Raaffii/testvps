import { ChevronRight, ChevronLeft, LoaderCircle } from "lucide-react";
import PropTypes from "prop-types";
import { format, parse, startOfWeek, getDay } from "date-fns";
import { enUS } from "date-fns/locale";
import { Calendar, dateFnsLocalizer } from "react-big-calendar";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { months } from "@/utils/months";
import toast from "react-hot-toast";
import { CalendarListSkeleton } from "./CalendarListSkeleton";
import { AddSlotDirectDate, Components } from ".";
import { Button } from "../ui/button";
import { useState } from "react";

export const CalendarList = ({
  clinics,
  clinicSchedules,
  clinicScheduleLoading,
  setSelectedSchedule,
  setClinicSchedule,
  modalAddDirectDateSlot,
  setModalAddDirectDateSlot,
  selectedDate,
  fetchScheduleById,
  addNewClinicSchedule,
  setModalDetail,
  selectedClinic,
  handleSelectClinic,
  handleSelectedDate,
  fetchAppointmentByClinicId,
}) => {
  // Setup date-fns localizer
  const locales = {
    "en-US": enUS,
  };

  const localizer = dateFnsLocalizer({
    format,
    parse,
    startOfWeek,
    getDay,
    locales,
  });

  const [calendarShow, setCalendarShow] = useState(0);

  //UTILS FROM MONTHS TO GET THE NAME OF THE NOW MONTHS AND NEXT MONTHS
  const month = months(calendarShow);

  //INITIATE EVENTS ARRAY
  const events = [];

  //PUSH EVENT ARRAY DEPENDS ON THE CLINICSCHEDULES IN THE DB
  clinicSchedules.forEach((clinic) => {
    const [dateOnly] = clinic.scheduledate.split("T");

    events.push({
      start: new Date(clinic.scheduledate),
      end: new Date(clinic.scheduledate),
      title: selectedClinic.name,
      idschedule: clinic.clinicscheduleid,
      startTime: `${dateOnly}T${clinic.starttime}`,
      clinicid: clinic.clinicid,
      clinicaddress: selectedClinic.clinicAddress,
      clinicdefaultduration: selectedClinic.defaultduration,
      scheduleRemainingSlot: clinic.slotRemaining,
      scheduleOriginSlot: clinic.slot,
      appointment: true,
    });
  });

  const handleChangeCalendar = (con) => {
    if (con == "next") {
      setCalendarShow(calendarShow + 1);
    } else if (con == "prev") {
      setCalendarShow(calendarShow - 1);
    } else {
      setCalendarShow(0);
    }
  };

  //COMPONENTS : THE NOTE IN THE CALENDAR
  const components = {
    event: ({ event }) => {
      if (event?.appointment) {
        return (
          <Components
            event={event}
            setModalDetail={setModalDetail}
            setSelectedSchedule={setSelectedSchedule}
            fetchAppointmentByClinicId={fetchAppointmentByClinicId}
          />
        );
      }
      //FOR FUTURE DEVELOPING IF NECESSARY
      if (event?.data?.blockout) {
        return <h1>Cek</h1>;
      }
      return null;
    },
    dateCellWrapper: ({ value }) => {
      const today = new Date();
      const isToday = value.toDateString() === today.toDateString();

      return (
        <div
          className={`relative w-full h-full border-x border-gray-200/60 cursor-pointer ${
            isToday && "bg-purple-300/50"
          }`}>
          {isToday && (
            <span className='absolute bottom-0 right-0 text-xs font-bold text-white bg-purple-700 p-1 rounded-tl-lg'>
              Today
            </span>
          )}
        </div>
      );
    },
  };

  return (
    <div className='lg:col-span-3 col-span-2 bg-white rounded-lg shadow-xl w-full gap-2 overflow-hidden'>
      <header className='bg-primary p-1'></header>
      {/****** THE CLINICS SELECT  ******/}
      <div className='flex flex-col sm:flex-row justify-between items-start sm:items-center p-3 sm:p-5 gap-3 sm:gap-2'>
        <div className='flex-1 min-w-0'>
          {clinicScheduleLoading ? (
            <div className='flex gap-2 font-semibold text-primary items-center'>
              <LoaderCircle className='animate-spin w-5 h-5' />
              <p className='text-sm sm:text-base'>Loading Clinic Schedule</p>
            </div>
          ) : (
            <div>
              <p className='font-bold text-lg sm:text-xl text-primary truncate'>
                {selectedClinic?.name || "Select a clinic"}
              </p>
              {selectedClinic?.clinicAddress && (
                <p className='text-sm text-gray-600 truncate mt-1 hidden sm:block'>
                  {selectedClinic.clinicAddress}
                </p>
              )}
            </div>
          )}
        </div>

        {/* Controls Section */}
        <div className='flex flex-col sm:flex-row gap-2 items-stretch sm:items-center w-full sm:w-auto'>
          {/***** CLINIC SELECTION *****/}
          <div className='w-full sm:w-48'>
            <Select onValueChange={(value) => handleSelectClinic(value)}>
              <SelectTrigger className='w-full h-9 outline-none focus:outline-none focus:ring-0 text-sm sm:text-base'>
                <SelectValue placeholder='Select Clinic' />
              </SelectTrigger>
              <SelectContent>
                <SelectGroup>
                  {clinics.map((clinic, index) => (
                    <SelectItem key={index} value={clinic.clinicid.toString()}>
                      {clinic.name}
                    </SelectItem>
                  ))}
                </SelectGroup>
              </SelectContent>
            </Select>
          </div>

          {/***** ADD SLOT MODAL *****/}
          <AddSlotDirectDate
            selectedClinic={selectedClinic}
            setClinicSchedule={setClinicSchedule}
            modalAddSlot={modalAddDirectDateSlot}
            setModalAddSlot={setModalAddDirectDateSlot}
            selectedDate={selectedDate}
            fetchScheduleById={fetchScheduleById}
            addNewClinicSchedule={addNewClinicSchedule}
          />
        </div>
      </div>
      {/****** THE CALENDARS  ******/}
      <div className='px-3 sm:px-5 pb-3 sm:pb-5'>
        <div className='grid grid-cols-1 lg:grid-cols-2 gap-4'>
          {/* CALENDAR 1 - CURRENT MONTH */}
          <div className='space-y-2'>
            <div className='flex gap-2 items-center h-10'>
              <Button
                variant='outline'
                onClick={() => handleChangeCalendar("now")}>
                Now
              </Button>
              <ChevronLeft
                onClick={() => handleChangeCalendar("prev")}
                className='cursor-pointer hover:text-blue-600'
              />
              <ChevronRight
                onClick={() => handleChangeCalendar("next")}
                className='cursor-pointer hover:text-blue-600'
              />
              <h1 className='text-base sm:text-lg font-semibold text-primary text-2xl'>
                {month.nowMonth}
              </h1>{" "}
            </div>
            <div className='relative'>
              {clinicScheduleLoading ? (
                <CalendarListSkeleton />
              ) : (
                <div className='rounded-xl overflow-hidden border-2 border-blue-800/10 relative'>
                  <Calendar
                    localizer={localizer}
                    events={events}
                    components={components}
                    startAccessor='start'
                    endAccessor='end'
                    style={{
                      height: window.innerWidth < 640 ? 350 : 500,
                      width: "100%",
                    }}
                    selectable={true}
                    toolbar={false}
                    date={new Date().setMonth(
                      new Date().getMonth() + calendarShow
                    )}
                    onSelectSlot={handleSelectedDate}
                    onDrillDown={() => {}}
                    views={["month"]}
                    popup={true}
                  />
                  {!selectedClinic?.clinicid && (
                    <div
                      className='absolute inset-0 bg-black/30 flex items-center justify-center z-40 cursor-pointer'
                      onClick={() => toast.error("Select Clinic first!")}>
                      <div className='text-center text-white'>
                        <span className='font-bold text-lg sm:text-xl block'>
                          Select Clinic
                        </span>
                        <span className='text-sm opacity-80 hidden sm:block'>
                          Choose a clinic to view schedules
                        </span>
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
          {/* CALENDAR 2 - NEXT MONTH */}
          <div className='space-y-2'>
            <div className='flex gap-2 items-center h-10'>
              <h1 className='text-base sm:text-lg font-semibold text-primary'>
                {month.nextMonth}
              </h1>{" "}
            </div>

            <div className='relative'>
              {clinicScheduleLoading ? (
                <CalendarListSkeleton />
              ) : (
                <div className='rounded-xl overflow-hidden border-2 border-blue-800/10 relative'>
                  <Calendar
                    localizer={localizer}
                    events={events}
                    components={components}
                    startAccessor='start'
                    endAccessor='end'
                    style={{
                      height: window.innerWidth < 640 ? 350 : 500,
                      width: "100%",
                    }}
                    selectable={true}
                    toolbar={false}
                    date={
                      new Date(
                        new Date().setMonth(
                          new Date().getMonth() + (1 + calendarShow)
                        )
                      )
                    }
                    onSelectSlot={handleSelectedDate}
                    onDrillDown={() => {}}
                    views={["month"]}
                    popup={true}
                  />
                  {!selectedClinic?.clinicid && (
                    <div
                      className='absolute inset-0 bg-black/30 flex items-center justify-center z-40 cursor-pointer'
                      onClick={() => toast.error("Select Clinic first!")}>
                      <div className='text-center text-white'>
                        <span className='font-bold text-lg sm:text-xl block'>
                          Select Clinic
                        </span>
                        <span className='text-sm opacity-80 hidden sm:block'>
                          Choose a clinic to view schedules
                        </span>
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>{" "}
      </div>
    </div>
  );
};

CalendarList.propTypes = {
  handleSelectClinic: PropTypes.func.isRequired,
  handleSelectedDate: PropTypes.func.isRequired,
  setModalDetail: PropTypes.func.isRequired,
  setClinicSchedule: PropTypes.func.isRequired,
  setModalAddDirectDateSlot: PropTypes.func.isRequired,
  setSelectedSchedule: PropTypes.func.isRequired,
  addNewClinicSchedule: PropTypes.func.isRequired,
  fetchScheduleById: PropTypes.func.isRequired,
  clinics: PropTypes.arrayOf(
    PropTypes.shape({
      name: PropTypes.string.isRequired,
    })
  ),
  clinicSchedules: PropTypes.arrayOf(
    PropTypes.shape({
      scheduledate: PropTypes.string.isRequired,
    })
  ),
  clinicScheduleLoading: PropTypes.bool,
  modalAddDirectDateSlot: PropTypes.bool,
  selectedClinic: PropTypes.object,
  selectedDate: PropTypes.object,
  fetchAppointmentByClinicId: PropTypes.func.isRequired,
};
