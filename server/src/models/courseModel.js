const pool = require("../config/db");

const CourseModel = {
  async findAll() {
    try {
      const [courses] = await pool.execute(
        "SELECT * FROM course WHERE active = true ORDER BY entereddate DESC"
      );
      return courses;
    } catch (error) {
      console.error("Error fetching courses:", error.message);
      throw new Error("Failed to fetch courses");
    }
  },

  async findActive() {
    try {
      const [courses] = await pool.execute(
        "SELECT * FROM course WHERE active = true ORDER BY entereddate DESC"
      );
      return courses;
    } catch (error) {
      console.error("Error fetching courses:", error.message);
      throw new Error("Failed to fetch courses");
    }
  },

  async findById(id) {
    try {
      const [course] = await pool.execute(
        "SELECT * FROM course WHERE courseid = ?",
        [id]
      );
      return course[0] || null;
    } catch (error) {
      console.error("Error fetching course by ID:", error.message);
      throw new Error("Failed to fetch course");
    }
  },

  async create(fields, values) {
    try {
      const placeholders = fields.map(() => "?").join(", ");
      const sql = `INSERT INTO course (${fields.join(
        ", "
      )}) VALUES (${placeholders})`;
      const [result] = await pool.query(sql, values);
      return result.insertId;
    } catch (error) {
      console.error("Error creating course:", error.message);
      throw new Error("Failed to create course");
    }
  },

  async update(fields, values, id) {
    try {
      const setClause = fields.map((field) => `${field} = ?`).join(", ");
      const sql = `UPDATE course SET ${setClause} WHERE courseid = ?`;
      await pool.query(sql, [...values, id]);
      return true;
    } catch (error) {
      console.error("Error updating course:", error.message);
      throw new Error("Failed to update course");
    }
  },

  async delete(id, courseData) {
    try {
      const sql = `
      UPDATE
        course
      SET
        editedby = ?,
        editeddate = ?,
        active = 0
      WHERE courseid = ?`;
      await pool.execute(sql, [courseData.editedby, courseData.editeddate, id]);
      return true;
    } catch (error) {
      console.error("Error deleting course:", error.message);
      throw new Error("Failed to delete course");
    }
  },

  async findContactStatusWithDetails() {
    try {
      const [results] = await pool.execute(`
        SELECT 
          cs.contactstatusid,
          cs.contactid,
          c.name AS contact_name,
          cs.contactstage,
          cs.courseid,
          co.coursedesc
        FROM 
          contactstatus cs
        LEFT JOIN 
          contacts c ON cs.contactid = c.contactid
        LEFT JOIN 
          course co ON cs.courseid = co.courseid
        WHERE 
          cs.active = 1;
      `);
      return results;
    } catch (error) {
      console.error("Error fetching contact status details:", error.message);
      throw new Error("Failed to fetch contact status details");
    }
  },

  async findContactStatusWithDetailsByCourseId(courseid) {
    try {
      const [results] = await pool.execute(
        `
        SELECT 
          cs.contactstatusid,
          cs.contactid,
          c.name AS contact_name,
          cs.contactstage,
          cs.courseid,
          co.coursedesc
        FROM 
          contactstatus cs
        LEFT JOIN 
          contacts c ON cs.contactid = c.contactid
        LEFT JOIN 
          course co ON cs.courseid = co.courseid
        WHERE 
          cs.active = 1 AND cs.courseid = ?;
        `,
        [courseid]
      );
      return results;
    } catch (error) {
      console.error(
        "Error fetching contact status details by courseid:",
        error.message
      );
      throw new Error("Failed to fetch contact status details by courseid");
    }
  },
};

module.exports = CourseModel;
