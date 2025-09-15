const CourseModel = require("../models/courseModel");

const courseService = {
  async getAllCourses() {
    return await CourseModel.findAll();
  },

  async getActiveCourses() {
    return await CourseModel.findActive();
  },

  async getCourseById(id) {
    const course = await CourseModel.findById(id);
    if (!course) {
      throw new Error("Course not found");
    }
    return course;
  },

  async createCourse(courseData) {
    const course = await CourseModel.findById(id);
    if (!course) {
      throw new Error("Course not found");
    }
    return course;
  },

  async updateCourse(id, courseData) {
    const fields = Object.keys(courseData);
    const values = Object.values(courseData);
    try {
      const courseId = await CourseModel.create(fields, values);
      return { id: courseId, ...courseData };
    } catch (error) {
      console.error("Error creating course:", error.message);
      throw new Error("An unexpected error occurred while creating the course");
    }
  },

  async deleteCourse(id, courseData) {
    const existingCourse = await CourseModel.findById(id);
    if (!existingCourse) {
      throw new Error("Course not found");
    }

    const isDeleted = await CourseModel.delete(id, courseData);
    if (!isDeleted) {
      throw new Error("Failed to delete course");
    }

    return true;
  },

  async getContactStatusDetails() {
    try {
      return await CourseModel.findContactStatusWithDetails();
    } catch (error) {
      console.error(
        "Error fetching contact status details in service:",
        error.message
      );
      throw new Error("Failed to fetch contact status details");
    }
  },

  async getContactStatusDetailsByCourseId(courseid) {
    try {
      return await CourseModel.findContactStatusWithDetailsByCourseId(courseid);
    } catch (error) {
      console.error(
        "Error fetching contact status details by courseid in service:",
        error.message
      );
      throw new Error("Failed to fetch contact status details by courseid");
    }
  },
};
module.exports = courseService;
