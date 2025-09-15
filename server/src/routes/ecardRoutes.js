const express = require("express");
const { authenticateToken } = require("../middlewares/authMiddleware");
const { updateEcard, extendEcard } = require("../controllers/ecardController");

const router = express.Router();
router.use(authenticateToken);

router.post("/", updateEcard);

router.put("/extend", extendEcard);

module.exports = router;
