const pool = require("../config/db");

const AppointmentModel = {
  async deleteDataAppointmentById(id) {
    const query = `DELETE FROM clientapptsch WHERE clinicscheduleid = ?;`;
    const [result] = await pool.query(query, [id]);
    return result;
  },

  async deleteByAppointmentId(id) {
    const query = `DELETE FROM clientapptsch WHERE clientapptschid = ?;`;
    const [result] = await pool.query(query, [id]);
    return result;
  },

  async addNewAppointment(data, userId) {
    const { scheduleId, contactId, eventDate, finishTime } = data;
    const [dateOnly, timeRaw] = eventDate.split("T");
    const [dateFinish, timeFinish] = finishTime.split("T");
    const timeOnly = timeRaw.split(".")[0];
    const query =
      "INSERT INTO clientapptsch (clientid,  clinicscheduleid, apptdate, starttime, endtime, enteredby, entereddate) VALUES (?,?,?,?,?,?,?)";
    const [result] = await pool.query(query, [
      contactId,
      scheduleId,
      dateOnly,
      timeOnly,
      timeFinish,
      userId,
      new Date(),
    ]);
    return result;
  },

  async getAppointmentByClinicid(id) {
    const query =
      "select * from clientapptsch JOIN contacts  ON clientapptsch.clientid = contacts.contactid   WHERE clinicscheduleid= ? ";
    const [rows] = await pool.query(query, [id]);
    return rows;
  },

  async updateDescriptionAppointment(data, id) {
    const { clientId, desc, appointmentId } = data;

    const query =
      "UPDATE clientapptsch SET description = ? WHERE clientapptschid = ?  AND clientid = ?";
    const [result] = await pool.query(query, [desc, appointmentId, clientId]);
    return result;
  },
};

module.exports = AppointmentModel;
