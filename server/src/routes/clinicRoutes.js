const express = require("express");
const clinicController = require("../controllers/clinicController");
const { authenticateToken, authorizedRole } = require("../middlewares/authMiddleware");

const router = express.Router();
router.use(authenticateToken);

// Public routes
router.get("/", clinicController.getClinics);
router.get("/active", clinicController.getActiveClinics);
router.get("/:id", clinicController.getClinicById);
router.get("/:id/patients", clinicController.getPatientsByClinic);

// Protected routes (admin and editor only)
router.use(authorizedRole(["admin", "editor"]));
router.post("/", clinicController.createClinic);
router.put("/:id", clinicController.updateClinic);
router.delete("/:id", clinicController.deleteClinic);

module.exports = router;
