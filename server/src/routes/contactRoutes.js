const express = require("express");
const { authenticateToken } = require("../middlewares/authMiddleware");
const {
  getContactsPagination,
  updateStatusContact,
  updateContact,
} = require("../controllers/contactController");

const router = express.Router();
router.use(authenticateToken);

router.get("/", getContactsPagination);

router.put("/", updateContact);

router.put("/contactstatusupdate/:id", getContactsPagination);

module.exports = router;
