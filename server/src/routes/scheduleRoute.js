const express = require("express");
const { authenticateToken, authorizedRole } = require("../middlewares/authMiddleware");

const scheduleController = require("../controllers/scheduleController");

const router = express.Router();
router.use(authenticateToken);

//protected route
router.use(authorizedRole(["admin", "editor"]));

//apoipment service handle clinic schedule and appoipment

//clinic Schedule
router.post("/", scheduleController.createClinicSchedule);
router.delete("/:id", scheduleController.delClinicScheduleByid);
router.get("/:id", scheduleController.getClinicScheduleByid);
router.put("/slot/:id", scheduleController.updateScheduleSlot);

module.exports = router;
