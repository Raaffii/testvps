const courseService = require("../services/courseService");

const getCourses = async (req, res) => {
  try {
    const courses = await courseService.getAllCourses();
    res.status(200).json({ success: true, data: courses });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

const getActiveCourses = async (req, res) => {
  try {
    const courses = await courseService.getActiveCourses();
    res.status(200).json({ success: true, data: courses });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

const getCourseById = async (req, res) => {
  try {
    const course = await courseService.getCourseById(req.params.id);
    res.status(200).json({ success: true, data: course });
  } catch (error) {
    if (error.message === "Course not found") {
      return res.status(404).json({ success: false, message: error.message });
    }
    res.status(500).json({ success: false, message: error.message });
  }
};

const createCourse = async (req, res) => {
  try {
    const { userId } = req.user;
    const courseData = {
      ...req.body,
      enteredby: userId,
      entereddate: new Date(),
    };

    const newCourse = await courseService.createCourse(courseData);
    res.status(201).json({
      success: true,
      message: "Course created successfully",
      data: newCourse,
    });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};

const updateCourse = async (req, res) => {
  try {
    const { userId } = req.user;
    const courseData = {
      ...req.body,
      editedby: userId,
      editeddate: new Date(),
    };

    const updatedCourse = await courseService.updateCourse(
      req.params.id,
      courseData
    );
    res.status(200).json({
      success: true,
      message: "Course updated successfully",
      data: updatedCourse,
    });
  } catch (error) {
    if (error.message === "Course not found") {
      return res.status(404).json({ success: false, message: error.message });
    }
    res.status(400).json({ success: false, message: error.message });
  }
};

const deleteCourse = async (req, res) => {
  try {
    const { userId } = req.user;
    const courseData = {
      editedby: userId,
      editeddate: new Date(),
    };
    await courseService.deleteCourse(req.params.id, courseData);
    res
      .status(200)
      .json({ success: true, message: "Course successfully deleted" });
  } catch (error) {
    if (error.message === "Course not found") {
      return res.status(404).json({ success: false, message: error.message });
    }
    res.status(500).json({ success: false, message: error.message });
  }
};

const getContactStatusDetails = async (req, res) => {
  try {
    const details = await courseService.getContactStatusDetails();
    res.status(200).json({
      success: true,
      data: details,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

const getContactStatusDetailsByCourseId = async (req, res) => {
  try {
    const courseid = req.params.id;
    const details = await courseService.getContactStatusDetailsByCourseId(
      courseid
    );
    res.status(200).json({
      success: true,
      data: details,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

module.exports = {
  getCourses,
  getActiveCourses,
  getCourseById,
  createCourse,
  updateCourse,
  deleteCourse,
  getContactStatusDetails,
  getContactStatusDetailsByCourseId,
};
