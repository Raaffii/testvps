const scheduleService = require("../services/scheduleService");

const createClinicSchedule = async (req, res) => {
  try {
    const { userId } = req.user;
    const response = await scheduleService.addClinicSchedule(req.body.clinicId, req.body.clinicSchedule, userId);
    res.status(201).json({
      success: true,
      message: "Clinic created successfully",
    });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};

const getClinicScheduleByid = async (req, res) => {
  try {
    const clinicSchedule = await scheduleService.getClinicScheduleWithId(req.params.id);
    res.status(200).json({ success: true, data: clinicSchedule });
  } catch (error) {
    if (error.message === "Clinic not found") {
      return res.status(404).json({ success: false, message: error.message });
    }
    res.status(500).json({ success: false, message: error.message });
  }
};

const updateScheduleSlot = async (req, res) => {
  try {
    const id = req.params.id;
    const slot = req.body.slot;

    const clinicSchedule = await scheduleService.updateSlot(id, slot);
    res.status(200).json({ success: true, data: clinicSchedule });
  } catch (error) {
    if (error.message === "Clinic not found") {
      return res.status(404).json({ success: false, message: error.message });
    }
    res.status(500).json({ success: false, message: error.message });
  }
};

const delClinicScheduleByid = async (req, res) => {
  try {
    const id = req.params.id;
    const result = await scheduleService.deleteScheduleDataByIds(id);
    res.status(200).json(result);
  } catch (error) {
    console.error("Error Delete data:", error);
    return res.status(500).json({ message: "Internal server error" });
  }
};

module.exports = { createClinicSchedule, getClinicScheduleByid, updateScheduleSlot, delClinicScheduleByid };
