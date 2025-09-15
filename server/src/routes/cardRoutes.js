const express = require("express");
const { authenticateToken, authorizedRole } = require("../middlewares/authMiddleware");

const cardController = require("../controllers/cardController");

const router = express.Router();
// router.use(authenticateToken);

router.post("/:id", cardController.addCard);

module.exports = router;
