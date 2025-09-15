const AppointmentModel = require("../models/appointmentModel");

const appointmentService = {
  async updateSlot(id, slot) {
    try {
      const result = AppointmentModel.updateSlotSchedule(id, slot);
      return result;
    } catch (err) {
      console.log("Error Update Slot");
      throw new Error("Error while update the solot");
    }
  },

  async deleteAppointmentDataByIds(id) {
    try {
      const result = await AppointmentModel.deleteDataAppointmentById(id);
      return result;
    } catch (error) {
      console.error("Failed to save consent:", error.message);
      throw new Error("Error while delete appointment id");
    }
  },

  async deleteByAppointmentId(id) {
    try {
      const result = await AppointmentModel.deleteByAppointmentId(id);
      return result;
    } catch (error) {
      console.error("Failed to save consent:", error.message);

      throw new Error("Error while delete appointment id");
    }
  },

  async getAppointmentWithClinicId(id) {
    try {
      const result = AppointmentModel.getAppointmentByClinicid(id);
      return result;
    } catch (err) {
      console.log("Error fatching");

      throw new Error("Error while get appointment");
    }
  },

  async putDescriptionToAppointment(id, data) {
    try {
      const { description, appointmentId } = data;

      const result = await Promise.all(
        description.map((item) =>
          AppointmentModel.updateDescriptionAppointment(item, appointmentId)
        )
      );
      return result;
    } catch (err) {
      console.log("Error Update Slot");
      throw new Error("Error while put description");
    }
  },

  async addAppointmentNew(data, userId) {
    try {
      const result = AppointmentModel.addNewAppointment(data, userId);
      return result;
    } catch (err) {
      console.log("Error fatching");
      throw new Error("Error while add appointment");
    }
  },
};

module.exports = appointmentService;
