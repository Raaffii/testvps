const express = require("express");
const {
  authenticateToken,
  authorizedRole,
} = require("../middlewares/authMiddleware");

const appointmentController = require("../controllers/appointmentController");

const router = express.Router();
router.use(authenticateToken);

//protected route
router.use(authorizedRole(["admin", "editor"]));

//apoipment service handle clinic schedule and appointment

//clinic Appointment //-->id =ClinicscheduleId
router.post("/", appointmentController.addAppointment);
router.get("/schedule/:id", appointmentController.getAppointmentByClinicId);
router.delete("/schedule/:id", appointmentController.delClinicAppointmentByid);
router.delete("/:id", appointmentController.delByAppointmentid);
router.put("/description/:id", appointmentController.putAppointmentDescription); //->appointmentid

module.exports = router;
