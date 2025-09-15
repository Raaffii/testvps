const express = require("express");
const { validateBody } = require("../middlewares/validateSchema");
const { loginSchema } = require("../schemas/authSchema");
const { loginUser } = require("../controllers/authController");

const router = express.Router();

// Login route
router.post("/login", validateBody(loginSchema), loginUser);

module.exports = router;
