const express = require("express");
const authRoute = require("./authRoutes");
const contactRoute = require("./contactRoutes");
const courseRoute = require("./courseRoutes");
const clinicRoute = require("./clinicRoutes");
const appointmentRoute = require("./appointmentRoutes");
const ecardRoute = require("./ecardRoutes");
const scheduleRoute = require("./scheduleRoute");

const Router = express.Router();

Router.use("/auth", authRoute);

Router.use("/contact", contactRoute);

Router.use("/course", courseRoute);

Router.use("/clinic", clinicRoute);

Router.use("/appointment", appointmentRoute);

Router.use("/schedule", scheduleRoute);

Router.use("/ecard", ecardRoute);

module.exports = Router;
