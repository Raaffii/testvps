const ScheduleModel = require("../models/scheduleModel");

const scheduleService = {
  async addClinicSchedule(id, data, userId) {
    try {
      const result = await Promise.all(data.map((schedule) => ScheduleModel.createClinicSchedule(schedule, id, userId)));
      return result;
    } catch (err) {
      console.log("Error fatching");
      throw new Error("Error while Add Schedule");
    }
  },

  async deleteScheduleDataByIds(id) {
    try {
      const result = await ScheduleModel.deleteDataScheduleById(id);
      return result;
    } catch (error) {
      console.error("Failed to save consent:", error.message);
      throw new Error("Error while delete schedule");
    }
  },
  async getClinicScheduleWithId(id) {
    try {
      const result = ScheduleModel.getClinicScheduleByid(id);
      return result;
    } catch (err) {
      console.log("Error fatching", err);
      throw new Error("Error while get clinic schedule");
    }
  },
  async updateSlot(id, slot) {
    try {
      const result = ScheduleModel.updateSlotSchedule(id, slot);
      return result;
    } catch (err) {
      console.log("Error Update Slot", err);
      throw new Error("Error while update the solot");
    }
  },
};
module.exports = scheduleService;
