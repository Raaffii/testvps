const pool = require("../config/db");

const EcardModel = {
  async createCard(contactId, cardno) {
    try {
      const now = new Date();
      const expires = new Date(now);
      expires.setFullYear(now.getFullYear() + 1);
      console.log("cardno", cardno);
      const query =
        "INSERT INTO mkhecard (ecardno, enrolled, expires,  entereddate) VALUES (?,?,?,?)";
      const [result] = await pool.query(query, [
        cardno,
        now,
        expires,
        new Date(),
      ]);

      const data = { idCard: result.insertId, contactId: contactId };

      return data;
    } catch (error) {
      console.error("Error creating ecard:", error.message);
      throw new Error("Failed to create clinic");
    }
  },
  async ExtendDay(ecardId, extend) {
    try {
      const sql = `UPDATE mkhecard SET expires = ? WHERE ecardid = ?;`;
      const [result] = await pool.query(sql, [extend, ecardId]);
      return result;
    } catch (error) {
      console.error("Error creating ecard:", error.message);
      throw new Error("Failed to create clinic");
    }
  },
};

module.exports = EcardModel;
