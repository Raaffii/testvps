const pool = require("../config/db");

const cardModel = {
  async createCard(contactId, cardno) {
    try {
      const sql = `UPDATE contacts SET cardno = ? WHERE contactid = ?;`;
      const [result] = await pool.query(sql, [cardno, contactId]);
      return result.insertId;
    } catch (error) {
      console.error("Error creating clinic:", error.message);
      throw new Error("Failed to create clinic");
    }
  },
  async getData(id) {
    try {
      const query = `SELECT * FROM contacts WHERE  contactid = ?`;
      const [rows] = await pool.query(query, [id]);
      return rows;
    } catch (error) {
      console.error("Error creating clinic:", error.message);
      throw new Error("Failed to create clinic");
    }
  },
};

module.exports = cardModel;
