const pool = require("../config/db");

const ScheduleModel = {
  async createClinicSchedule(schedule, id, userId) {
    const { datetime, slot } = schedule;
    const [dateOnly, timeOnly] = datetime.split("T");

    const query = "INSERT INTO clinicschedule (clinicid,  scheduledate, starttime, slot, slotremaining, enteredby, entereddate) VALUES (?,?,?,?,?,?,?)";
    const [result] = await pool.query(query, [id, dateOnly, timeOnly, slot, slot, userId, new Date()]);
    return result;
  },
  async getClinicScheduleByid(id) {
    const query = "select * from clinicschedule WHERE clinicid= ? ";
    const [rows] = await pool.query(query, [id]);

    return rows;
  },

  async deleteDataScheduleById(id) {
    const query = `DELETE FROM clinicschedule WHERE clinicscheduleid = ?;`;
    const [result] = await pool.query(query, [id]);
    return result;
  },
  async updateSlotSchedule(id, slot) {
    const query = "UPDATE clinicschedule SET slotRemaining = ? WHERE clinicscheduleid = ?";
    const [result] = await pool.query(query, [slot, id]);
    return result;
  },
};
module.exports = ScheduleModel;
