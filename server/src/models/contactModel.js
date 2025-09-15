const pool = require("../config/db");
const maskId = require("../utils/maskId");
const ContactModel = {
  async findAllByPagination(
    page = 1,
    limit = 10,
    searchTerm = "",
    courseName = "",
    status = "",
    cardStatus = ""
  ) {
    try {
      page = Number(page) || 1;
      limit = Number(limit) || 10;
      const offset = (page - 1) * limit;

      let conditions = [];
      let params = [];

      conditions.push("c.active = true");

      // Search condition
      if (searchTerm && searchTerm.trim() !== "") {
        conditions.push(`(
          c.name LIKE ? OR 
          c.cardno LIKE ? OR 
          c.emailaddress LIKE ? OR 
          c.phonenumber LIKE ? OR
          cs.contactstage LIKE ? OR
          co.coursedesc LIKE ?
        )`);

        const searchPattern = `%${searchTerm.trim()}%`;
        params.push(
          searchPattern,
          searchPattern,
          searchPattern,
          searchPattern,
          searchPattern,
          searchPattern
        );
      }

      // Course name filter
      if (courseName && courseName.trim() !== "") {
        conditions.push("co.coursedesc LIKE ?");
        params.push(`%${courseName.trim()}%`);
      }

      // Status filter
      if (status && status.trim() !== "") {
        conditions.push("cs.contactstage LIKE ?");
        params.push(`%${status.trim()}%`);
      }

      if (cardStatus && cardStatus.trim() !== "") {
        if (cardStatus === "card") {
          conditions.push("c.cardno IS NOT NULL");
        } else {
          conditions.push("c.cardno IS NULL ");
        }
      }

      // Combine all conditions
      const whereClause =
        conditions.length > 0 ? `WHERE ${conditions.join(" AND ")}` : "";

      const query = `
        SELECT 
            c.contactid,
            c.picture,
            c.name,
            c.cardno,
            c.emailaddress,
            c.phonenumber,
            c.entereddate,
            c.idno AS nric,
            pp.subsidyamt AS subsidy,
            cs.contactstage AS status,
            co.coursedesc AS coursename,
            ec.ecardno AS cardno,
            ec.expires AS expires
        FROM contacts c
        LEFT JOIN (
            SELECT 
                contactid,
                contactstage,
                courseid,
                entereddate,
                ROW_NUMBER() OVER (PARTITION BY contactid ORDER BY entereddate DESC) AS rn
            FROM contactstatus
            WHERE active = true
        ) cs ON c.contactid = cs.contactid AND cs.rn = 1
        LEFT JOIN course co 
            ON cs.courseid = co.courseid 
            AND co.active = true
        LEFT JOIN mkhecard ec ON c.cardno = ec.ecardid
        LEFT JOIN payplan pp 
            ON c.contactid = pp.contactid 
            AND pp.active = true
        ${whereClause}
        ORDER BY c.entereddate DESC
        LIMIT ? OFFSET ?
      `;

      const [contacts] = await pool.execute(query, [
        ...params,
        String(limit),
        String(offset),
      ]);

      const countQuery = `
        SELECT COUNT(*) AS total 
        FROM contacts c
        LEFT JOIN (
            SELECT 
                contactid,
                contactstage,
                courseid,
                entereddate,
                ROW_NUMBER() OVER (PARTITION BY contactid ORDER BY entereddate DESC) AS rn
            FROM contactstatus
            WHERE active = true
        ) cs ON c.contactid = cs.contactid AND cs.rn = 1
        LEFT JOIN course co 
            ON cs.courseid = co.courseid 
            AND co.active = true
        ${whereClause}
      `;

      const [[{ total }]] = await pool.execute(countQuery, params);

      return { contacts, total };
    } catch (error) {
      console.error("Error fetching contacts:", error.message);
      throw new Error("Failed to fetch contacts");
    }
  },

  async getContactDetailsById(id) {
    try {
      const [contact] = await pool.execute(
        `
        SELECT 
          c.contactid,
          c.name,
          c.cardno,
          c.emailaddress,
          c.phonenumber,
          c.hpnumber,
          c.dob,
          c.joboccupation,
          c.highestqual,
          c.maritialstatus,
          c.postalcode,
          c.hseno,
          c.streetname,
          c.floor,
          c.unit,
          c.buildingname,
          c.emergencycontacname,
          c.emergencyrelation,
          c.emergencycontacthp,
          c.picture,
          c.idno,
          cs.contactstage as status,
          co.coursedesc as course,
          ec.expires,
          ec.ecardid,
          p.payplanid,
          p.clinicid,
          p.treatmentamt,
          p.treatmentlen,
          p.subsidyamt,
          p.noofmthinstal,
          p.startday,
          p.startmthnum,
          p.startyear,
          p.instoneamt,
          p.instmthlyamt,
          p.instlastamt,
          p.payable,
          p.entereddate as payplan_entereddate,
          p.editeddate as payplan_editeddate,
          COALESCE(r.paymentamt, 0) AS total_paid,
          (p.payable - COALESCE(r.paymentamt, 0)) AS remaining_balance
        FROM contacts c
        LEFT JOIN (
            SELECT 
                contactid,
                contactstage,
                courseid,
                entereddate,
                ROW_NUMBER() OVER (PARTITION BY contactid ORDER BY entereddate DESC) as rn
            FROM contactstatus
            WHERE active = true
        ) cs ON c.contactid = cs.contactid AND cs.rn = 1
        LEFT JOIN course co ON cs.courseid = co.courseid AND co.active = true
        LEFT JOIN mkhecard ec ON c.cardno = ec.ecardid
        LEFT JOIN (
            SELECT 
                payplanid,
                contactid,
                clinicid,
                treatmentamt,
                treatmentlen,
                subsidyamt,
                noofmthinstal,
                startday,
                startmthnum,
                startyear,
                instoneamt,
                instmthlyamt,
                instlastamt,
                (treatmentamt - subsidyamt) AS payable,
                entereddate,
                editeddate,
                ROW_NUMBER() OVER (PARTITION BY contactid ORDER BY entereddate DESC) as rn
            FROM payplan
            WHERE active = true
        ) p ON c.contactid = p.contactid AND p.rn = 1
        LEFT JOIN (
            SELECT 
                contactid, 
                SUM(rcamt) AS paymentamt
            FROM
                rchd
            WHERE
                active = true
            GROUP BY contactid
        ) r ON c.contactid = r.contactid
        WHERE c.contactid = ? 
        AND c.active = true
        `,
        [id]
      );
      return contact[0] || null;
    } catch (error) {
      console.error("Error fetching contact by ID:", error.message);
      throw new Error("Failed to fetch contact");
    }
  },

  async createContact(fields, values) {
    try {
      const placeholders = fields.map(() => "?").join(", ");
      const sql = `INSERT INTO contacts (${fields.join(
        ", "
      )}) VALUES (${placeholders})`;
      const [result] = await pool.query(sql, values);
      return result.insertId;
    } catch (error) {
      console.error("Error creating contact:", error.message);
      throw new Error("Failed to create contact");
    }
  },

  async updateContact(data) {
    try {
      // const setClause = fields.map((field) => `${field} = ?`).join(", ");

      for (const item of data) {
        const sql = `UPDATE contacts SET cardno = ? WHERE contactid = ?`;
        await pool.query(sql, [item.idCard, item.contactId]);
      }
      return true;
    } catch (error) {
      console.error("Error updating contact:", error.message);
      throw new Error("Failed to update contact");
    }
  },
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
  async getDataExtend(id) {
    try {
      const query = `SELECT ec.expires, ec.ecardid  FROM contacts co LEFT JOIN mkhecard ec ON co.cardno= ec.ecardid WHERE  co.contactid = ?`;
      const [rows] = await pool.query(query, [id]);

      return rows;
    } catch (error) {
      console.error("Error creating clinic:", error.message);
      throw new Error("Failed to create clinic");
    }
  },
};

module.exports = ContactModel;
