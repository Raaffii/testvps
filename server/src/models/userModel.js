const pool = require("../config/db");

const UserModel = {
  async findUserByEmail(email) {
    const [rows] = await pool.query(
      `SELECT * FROM users WHERE email = ? AND active = true`,
      [email]
    );
    return rows[0];
  },

  async findUserById(userId) {
    const [rows] = await pool.query(
      `SELECT * FROM users WHERE userid = ? AND active = true`,
      [userId]
    );
    return rows[0];
  },

  async createUser(userData) {
    try {
      const {
        name,
        email,
        password,
        contactid,
        role = "user",
        two_factor_enabled = 0,
      } = userData;

      const [result] = await pool.query(
        `INSERT INTO users (email, name, password, role, active, contactid, two_factor_enabled) 
         VALUES (?, ?, ?, ?, true, ?, ?)`,
        [email, name, password, role, contactid, two_factor_enabled]
      );

      return result.insertId;
    } catch (error) {
      console.error("Error creating user:", error.message);
      throw new Error("Failed to create user");
    }
  },

  async updateUserPassword(userId, hashedPassword) {
    try {
      await pool.query(
        `UPDATE users SET password = ? WHERE userid = ? AND active = true`,
        [hashedPassword, userId]
      );
      return true;
    } catch (error) {
      console.error("Error updating user password:", error.message);
      throw new Error("Failed to update password");
    }
  },
};

module.exports = UserModel;
