const express = require("express");

const protect = require("../middleware/authMiddleware");
const authorize = require("../middleware/roleMiddleware");

const {
  validateAttendance
} = require("../middleware/validationMiddleware");

const {
  getAttendance,
  markAttendance,
  updateAttendance
} = require("../controllers/attendanceController");

const router = express.Router();

router.get(
  "/",
  protect,
  authorize("Admin", "Supervisor"),
  getAttendance
);

router.post(
  "/",
  protect,
  authorize("Admin", "Supervisor"),
  validateAttendance,
  markAttendance
);

router.put(
  "/:id",
  protect,
  authorize("Admin", "Supervisor"),
  validateAttendance,
  updateAttendance
);

module.exports = router;