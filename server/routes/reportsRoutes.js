const express = require("express");
const router = express.Router();

const authMiddleware = require("../middleware/authMiddleware");
const authorize = require("../middleware/roleMiddleware");

const {
  getReports,
  getAttendanceStats,
  getDivisionStats,
  getMonthlyAttendance,
  exportAttendanceReport
} = require("../controllers/reportsController");

// All routes require authentication
router.use(authMiddleware);

// Only Admin and Supervisor can access reports
router.get("/", authorize("Admin", "Supervisor"), getReports);
router.get("/attendance-stats", authorize("Admin", "Supervisor"), getAttendanceStats);
router.get("/division-stats", authorize("Admin", "Supervisor"), getDivisionStats);
router.get("/monthly/:year/:month", authorize("Admin", "Supervisor"), getMonthlyAttendance);
router.get("/export/:format", authorize("Admin", "Supervisor"), exportAttendanceReport);

module.exports = router;
