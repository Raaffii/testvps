const pool = require("../config/db");

const ClinicModel = {
  // Fetch all clinics
  async findAll() {
    try {
      const [clinics] = await pool.execute("SELECT * FROM clinic ORDER BY entereddate DESC");
      return clinics;
    } catch (error) {
      console.error("Error fetching clinics:", error.message);
      throw new Error("Failed to fetch clinics");
    }
  },

  // Fetch active clinics
  async findActive() {
    try {
      const [clinics] = await pool.execute("SELECT * FROM clinic WHERE active = true ORDER BY entereddate DESC");
      return clinics;
    } catch (error) {
      console.error("Error fetching active clinics:", error.message);
      throw new Error("Failed to fetch active clinics");
    }
  },

  // Fetch a single clinic by ID
  async findById(id) {
    try {
      const [clinic] = await pool.execute("SELECT * FROM clinic WHERE clinicid = ? AND active = true", [id]);
      return clinic[0] || null;
    } catch (error) {
      console.error("Error fetching clinic by ID:", error.message);
      throw new Error("Failed to fetch clinic");
    }
  },

  // Check if clinic has active payment plans
  async hasActivePayPlans(clinicId) {
    try {
      const [result] = await pool.execute("SELECT COUNT(*) as count FROM payplan WHERE clinicid = ? AND active = true", [clinicId]);
      return result[0].count > 0;
    } catch (error) {
      console.error("Error checking for active payment plans:", error.message);
      throw new Error("Failed to check for active payment plans");
    }
  },

  // Insert a new clinic into the database
  async create(fields, values) {
    try {
      const placeholders = fields.map(() => "?").join(", ");
      const sql = `INSERT INTO clinic (${fields.join(", ")}) VALUES (${placeholders})`;
      const [result] = await pool.query(sql, values);
      return result.insertId;
    } catch (error) {
      console.error("Error creating clinic:", error.message);
      throw new Error("Failed to create clinic");
    }
  },

  // Update a clinic
  async update(fields, values, id) {
    try {
      const setClause = fields.map((field) => `${field} = ?`).join(", ");
      const sql = `UPDATE clinic SET ${setClause} WHERE clinicid = ?`;
      await pool.query(sql, [...values, id]);
      return true;
    } catch (error) {
      console.error("Error updating clinic:", error.message);
      throw new Error("Failed to update clinic");
    }
  },

  // Soft delete a clinic
  async delete(id, clinicData) {
    try {
      // First check if there are any active payment plans for this clinic
      const hasActivePayPlans = await this.hasActivePayPlans(id);
      if (hasActivePayPlans) {
        throw new Error("Cannot delete clinic with active payment plans");
      }

      const sql = `
      UPDATE
        clinic
      SET
        editedby = ?,
        editeddate = ?,
        active = 0
      WHERE clinicid = ?`;
      await pool.execute(sql, [clinicData.editedby, clinicData.editeddate, id]);
      return true;
    } catch (error) {
      console.error("Error deleting clinic:", error.message);
      throw error;
    }
  },

  // Get patients by clinic
  async getPatientsByClinic(clinicId, page = 1, limit = 10, searchTerm = "") {
    try {
      page = Number(page) || 1;
      limit = Number(limit) || 10;
      const offset = (page - 1) * limit;

      let conditions = [];
      let params = [];

      conditions.push("p.clinicid = ?");
      params.push(clinicId);

      conditions.push("p.active = ?");
      params.push(1);

      // Search condition
      if (searchTerm && searchTerm.trim() !== "") {
        conditions.push(`(
        c.name LIKE ? OR 
        c.cardno LIKE ? OR 
        c.emailaddress LIKE ? OR 
        c.phonenumber LIKE ?
      )`);

        const searchPattern = `%${searchTerm.trim()}%`;
        params.push(searchPattern, searchPattern, searchPattern, searchPattern);
      }

      const whereClause = conditions.length > 0 ? `WHERE ${conditions.join(" AND ")}` : "";

      const dataQuery = `
      SELECT 
        c.contactid,
        c.name,
        c.cardno,
        c.emailaddress,
        c.phonenumber,
        p.payplanid,
        p.treatmentamt,
        p.treatmentlen,
        p.subsidyamt,
        p.noofmthinstal,
        p.startday,
        p.startmthnum,
        p.startyear,
        p.instoneamt,
        p.instmthlyamt,
        p.instlastamt
      FROM contacts c
      INNER JOIN payplan p ON c.contactid = p.contactid
      ${whereClause}
      ORDER BY p.entereddate DESC
      LIMIT ? OFFSET ?
    `;

      // Execute data query with all parameters
      const [patients] = await pool.execute(dataQuery, [...params, String(limit), String(offset)]);

      // Count query
      const countQuery = `
      SELECT COUNT(*) as total 
      FROM contacts c
      INNER JOIN payplan p ON c.contactid = p.contactid
      ${whereClause}
    `;

      const [[{ total }]] = await pool.execute(countQuery, params);
      const totalPage = Math.ceil(total / limit);

      return {
        data: patients,
        pagination: {
          page: page,
          pageSize: limit,
          totalPage,
          totalItem: total,
        },
      };
    } catch (error) {
      console.error("Database error:", error);
      throw new Error("Failed to fetch patients for clinic");
    }
  },
};

module.exports = ClinicModel;
