const express = require("express");
const router = express.Router();

const authMiddleware = require("../middleware/authMiddleware");
const authorize = require("../middleware/roleMiddleware");

const {
  getSettings,
  updateSettings,
  getSystemLogs,
  clearSystemLogs,
  createBackup,
  restoreBackup,
  getBackupStatus
} = require("../controllers/settingsController");

// All routes require authentication
router.use(authMiddleware);

// Only Admin can access settings
router.get("/", authorize("Admin"), getSettings);
router.put("/", authorize("Admin"), updateSettings);
router.get("/logs", authorize("Admin"), getSystemLogs);
router.delete("/logs", authorize("Admin"), clearSystemLogs);
router.get("/backup", authorize("Admin"), getBackupStatus);
router.post("/backup", authorize("Admin"), createBackup);
router.post("/restore/:backupId", authorize("Admin"), restoreBackup);

module.exports = router;
