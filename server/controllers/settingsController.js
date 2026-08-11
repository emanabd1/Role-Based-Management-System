// Settings Controller
// In a real application, this would save/retrieve from a Settings collection

let systemSettings = {
  theme: "light",
  autoAddEvents: true,
  publicPhone: false,
  emailNotifications: true,
  attendanceReminders: true,
  weeklyReports: false
};

let systemLogs = [];

// Get system settings
exports.getSettings = (req, res) => {
  try {
    res.status(200).json({
      success: true,
      settings: systemSettings
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch settings"
    });
  }
};

// Update system settings
exports.updateSettings = (req, res) => {
  try {
    const { theme, autoAddEvents, publicPhone, emailNotifications, attendanceReminders, weeklyReports } = req.body;

    if (theme !== undefined) systemSettings.theme = theme;
    if (autoAddEvents !== undefined) systemSettings.autoAddEvents = autoAddEvents;
    if (publicPhone !== undefined) systemSettings.publicPhone = publicPhone;
    if (emailNotifications !== undefined) systemSettings.emailNotifications = emailNotifications;
    if (attendanceReminders !== undefined) systemSettings.attendanceReminders = attendanceReminders;
    if (weeklyReports !== undefined) systemSettings.weeklyReports = weeklyReports;

    // Log the activity
    systemLogs.push({
      timestamp: new Date(),
      action: "Settings Updated",
      changes: req.body
    });

    res.status(200).json({
      success: true,
      message: "Settings updated successfully",
      settings: systemSettings
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to update settings"
    });
  }
};

// Get system logs
exports.getSystemLogs = (req, res) => {
  try {
    const limit = req.query.limit || 50;
    const logs = systemLogs.slice(-limit).reverse();

    res.status(200).json({
      success: true,
      logs,
      total: systemLogs.length
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch system logs"
    });
  }
};

// Clear system logs
exports.clearSystemLogs = (req, res) => {
  try {
    systemLogs = [];

    res.status(200).json({
      success: true,
      message: "System logs cleared successfully"
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to clear system logs"
    });
  }
};

// Create backup
exports.createBackup = (req, res) => {
  try {
    const backup = {
      id: Date.now(),
      timestamp: new Date(),
      settings: JSON.parse(JSON.stringify(systemSettings)),
      logsCount: systemLogs.length
    };

    // In a real application, this would save to a database/file
    res.status(200).json({
      success: true,
      message: "Backup created successfully",
      backup
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to create backup"
    });
  }
};

// Restore backup
exports.restoreBackup = (req, res) => {
  try {
    const { backupId } = req.params;

    // In a real application, this would retrieve from database/file
    res.status(200).json({
      success: true,
      message: "Backup restored successfully"
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to restore backup"
    });
  }
};

// Get backup status
exports.getBackupStatus = (req, res) => {
  try {
    res.status(200).json({
      success: true,
      status: {
        lastBackup: new Date(Date.now() - 24 * 60 * 60 * 1000),
        nextScheduled: new Date(Date.now() + 24 * 60 * 60 * 1000),
        autoBackupEnabled: true,
        backupFrequency: "daily"
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch backup status"
    });
  }
};
