const express = require("express");
const courseController = require("../controllers/courseController");
const {
  authenticateToken,
  authorizedRole,
} = require("../middlewares/authMiddleware");

const router = express.Router();

// Apply authentication middleware to all routes
router.use(authenticateToken);

// Public routes (only require authentication)
router.get("/", courseController.getCourses);
router.get("/active", courseController.getActiveCourses);
router.get("/status", courseController.getContactStatusDetails);
router.get("/status/:id", courseController.getContactStatusDetailsByCourseId);
router.get("/:id", courseController.getCourseById);

// Protected routes (require admin or editor role)
router.use(authorizedRole(["admin", "editor"]));
router.post("/", courseController.createCourse);
router.put("/:id", courseController.updateCourse);
router.delete("/:id", courseController.deleteCourse);

module.exports = router;
