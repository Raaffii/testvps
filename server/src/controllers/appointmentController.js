const appointmentService = require("../services/appointmentService");

const getAppointment = async (req, res) => {
  try {
    const clinics = await appointmentService.getAppointment();
    res.status(200).json({ success: true, data: clinics });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getAppointmentByClinicId = async (req, res) => {
  try {
    const clinicId = req.params.id;
    const data = await appointmentService.getAppointmentWithClinicId(clinicId);
    res.status(200).json({ success: true, data: data });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const addAppointment = async (req, res) => {
  try {
    const { userId } = req.user;
    await appointmentService.addAppointmentNew(req.body, userId);
    res.status(201).json({
      success: true,
      message: "Appointment Created successfully",
    });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
};

const delClinicAppointmentByid = async (req, res) => {
  try {
    const id = req.params.id;
    const result = await appointmentService.deleteAppointmentDataByIds(id);
    res.status(200).json(result);
  } catch (error) {
    console.error("Error Delete data:", error);
    return res.status(500).json({ message: "Internal server error" });
  }
};

const delByAppointmentid = async (req, res) => {
  try {
    const id = req.params.id;
    const result = await appointmentService.deleteByAppointmentId(id);
    res.status(200).json(result);
  } catch (error) {
    console.error("Error Delete data:", error);
    return res.status(500).json({ message: "Internal server error" });
  }
};

const putAppointmentDescription = async (req, res) => {
  try {
    const id = req.params.id;
    const clinicSchedule = await appointmentService.putDescriptionToAppointment(
      id,
      req.body
    );
    res.status(200).json({ success: true, data: clinicSchedule });
  } catch (error) {
    console.error("Error Putdescription data:", error);
    return res.status(500).json({ message: "Internal server error" });
  }
};

module.exports = {
  getAppointment,
  addAppointment,
  getAppointmentByClinicId,
  delClinicAppointmentByid,
  delByAppointmentid,
  putAppointmentDescription,
};
