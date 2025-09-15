import { useState, useEffect, useRef } from "react";
import toast from "react-hot-toast";
import { useClinic } from "@/hooks/useClinic";
import { useContacts } from "@/hooks/useContacts";
import { useClinicSchedule } from "@/hooks/useClinicSchedule";
import { useCourse } from "@/hooks/useCourse";
import { DndContext } from "@dnd-kit/core";
import { formatDateTimeLocal } from "@/utils/formatDateUtils";
import { useAppointment } from "@/hooks/useAppointment";
import {
  CalendarList,
  ContactsList,
  ModalDetailDate,
} from "@/components/appointments";

const AppointmentsPage = () => {
  const { clinics, fetchActiveClinicsData } = useClinic();
  const {
    contacts,
    loading,
    error,
    pagination,
    params,
    onPageChange,
    onPageSizeChange,
    onFilterChange,
    onSearch,
    setParams,
    fetchContacts,
  } = useContacts();
  const {
    appointment,
    appointmentLoading,
    fetchAppointmentByClinicId,
    createAddApointment,
    deleteAppointmentByidClinic,
    putAppointmentDescription,
    deleteByidAppointment,
  } = useAppointment();
  const {
    clinicSchedules,
    clinicScheduleLoading,
    scheduleSlotUpdate,
    fetchScheduleById,
    deleteScheduleById,
    addNewClinicSchedule,
  } = useClinicSchedule();
  const { courses, fetchCoursesData } = useCourse();

  const [selectedClinic, setSelectedClinic] = useState({});
  const [clinicSchedule, setClinicSchedule] = useState([]);
  const [modalDetail, setModalDetail] = useState(false);
  const [selectedSchedule, setSelectedSchedule] = useState();
  const [modalAddDirectDateSlot, setModalAddDirectDateSlot] = useState(false);
  const [selectedDate, setSelectedDate] = useState();
  const hasFetchedData = useRef(false);

  useEffect(() => {
    if (hasFetchedData.current) return;
    hasFetchedData.current = true;

    const loadInitialData = async () => {
      try {
        setParams({
          limit: 5,
          status: "ontreatment",
        });

        const [courseResult, clinicResult, contactResult] = await Promise.all([
          fetchCoursesData(true),
          fetchActiveClinicsData(),
          fetchContacts({
            page: 1,
            limit: 5,
            status: "ontreatment",
          }),
        ]);

        // Check for errors
        if (!clinicResult.success && clinicResult.error) {
          toast.error(clinicResult.error);
        }

        if (!contactResult.success && contactResult.error) {
          toast.error(contactResult.error);
        }
        if (!courseResult.success && courseResult.error) {
          toast.error(courseResult.error);
        }
      } catch (error) {
        console.error("Error loading initial data:", error);
        toast.error("Failed to load initial data");
      }
    };

    loadInitialData();
  }, [setParams, fetchContacts, fetchActiveClinicsData, fetchCoursesData]);

  // Separate useEffect for fetching appointment when selectedSchedule changes
  useEffect(() => {
    if (selectedSchedule?.idschedule) {
      fetchAppointmentByClinicId(selectedSchedule.idschedule);
    }
  }, [selectedSchedule?.idschedule, fetchAppointmentByClinicId]);

  const handleSelectClinic = async (clinicId) => {
    // Find the clinic object by ID instead of parsing JSON
    const clinic = clinics.find(
      (clinic) => clinic.clinicid.toString() === clinicId
    );

    if (!clinic) {
      toast.error("Clinic not found");
      return;
    }

    setSelectedClinic(clinic);

    try {
      const selectedSchedule = await fetchScheduleById(clinic.clinicid);
      setClinicSchedule(selectedSchedule);
    } catch (error) {
      console.error("Error fetching schedule:", error);
      toast.error("Failed to fetch clinic schedule");
    }
  };

  const handleSelectedDate = (sel) => {
    setSelectedDate(sel.start);
    setModalAddDirectDateSlot(true);
  };
  const activeFilters = {
    courseName: params.courseName,
  };

  //HANDLE DRAG
  async function handleDragEnd(event) {
    const { active, over } = event;
    if (!over) return;

    if (over.data.current.remainingslot - 1 < 0) {
      toast.error("No slot available");
    } else {
      await scheduleSlotUpdate(over.id, over.data.current.remainingslot - 1);
      const eventDate = over.data.current.starttime;

      //add time with the duration of queue
      const patientNumber =
        over.data.current.originslot - over.data.current.remainingslot;
      const duration = over.data.current.defaultduration * patientNumber;
      const durationFinish =
        over.data.current.defaultduration * (patientNumber + 1);
      const time = new Date(eventDate);
      const finalTimeDuration = new Date(time.getTime() + duration * 60 * 1000);
      const finalTimeDurationFinish = new Date(
        time.getTime() + durationFinish * 60 * 1000
      );

      const startTime = formatDateTimeLocal(finalTimeDuration);
      const finishTime = formatDateTimeLocal(finalTimeDurationFinish);

      await createAddApointment(over.id, active.id, startTime, finishTime);

      const selectedSchedule = await fetchScheduleById(
        over.data.current.clinicid
      );
      setClinicSchedule(selectedSchedule);
    }
  }

  return (
    <div className='min-h-screen mx-auto p-4 md:p-8'>
      <div className='flex-1 min-w-0'>
        <h1 className='text-2xl md:text-3xl font-bold tracking-tight text-primary truncate'>
          Appointment
        </h1>
        <p className='text-sm text-muted-foreground'>Manage Appointment</p>
      </div>
      <DndContext onDragEnd={handleDragEnd}>
        <div className='sm:grid grid-cols-4 md:gap-3 my-5 space-y-2 sm:space-y-0 sm:space-x-2 md:space-x-0'>
          {/* Contact List */}
          <ContactsList
            onFilterChange={onFilterChange}
            contacts={contacts}
            pagination={pagination}
            onPageChange={onPageChange}
            onPageSizeChange={onPageSizeChange}
            loading={loading}
            error={error}
            onSearch={onSearch}
            activeFilters={activeFilters}
            courses={courses}
          />

          {/* Calendar List */}
          <CalendarList
            clinics={clinics}
            clinicScheduleLoading={clinicScheduleLoading}
            clinicSchedules={clinicSchedules}
            selectedClinic={selectedClinic}
            modalAddDirectDateSlot={modalAddDirectDateSlot}
            setModalAddDirectDateSlot={setModalAddDirectDateSlot}
            handleSelectClinic={handleSelectClinic}
            setModalDetail={setModalDetail}
            setClinicSchedule={setClinicSchedule}
            handleSelectedDate={handleSelectedDate}
            selectedDate={selectedDate}
            fetchScheduleById={fetchScheduleById}
            addNewClinicSchedule={addNewClinicSchedule}
            setSelectedSchedule={setSelectedSchedule}
            fetchAppointmentByClinicId={fetchAppointmentByClinicId}
          />
        </div>

        {/* modal for detail date when the appointment date is clicked*/}
        {modalDetail && (
          <ModalDetailDate
            selectedSchedule={selectedSchedule}
            appointment={appointment}
            setModalDetail={setModalDetail}
            contacts={contacts}
            setClinicSchedule={setClinicSchedule}
            clinicSchedule={clinicSchedule}
            deleteScheduleById={deleteScheduleById}
            deleteAppointmentByidClinic={deleteAppointmentByidClinic}
            putAppointmentDescription={putAppointmentDescription}
            deleteByidAppointment={deleteByidAppointment}
            scheduleSlotUpdate={scheduleSlotUpdate}
            appointmentLoading={appointmentLoading}
          />
        )}
      </DndContext>
    </div>
  );
};

export default AppointmentsPage;
