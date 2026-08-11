const Member = require("../models/Member");
const Attendance = require("../models/Attendance");

// Get attendance statistics
exports.getAttendanceStats = async (req, res) => {
  try {
    const stats = await Attendance.aggregate([
      {
        $group: {
          _id: "$status",
          count: { $sum: 1 }
        }
      }
    ]);

    const response = {
      success: true,
      present: stats.find((s) => s._id === "Present")?.count || 0,
      absent: stats.find((s) => s._id === "Absent")?.count || 0,
      total: stats.reduce((sum, s) => sum + s.count, 0)
    };

    res.status(200).json(response);
  } catch (error) {
    res.status(500).json({ success: false, message: "Failed to fetch attendance stats" });
  }
};

// Get division-wise statistics
exports.getDivisionStats = async (req, res) => {
  try {
    const divisions = await Member.aggregate([
      {
        $group: {
          _id: "$division",
          count: { $sum: 1 }
        }
      },
      { $sort: { count: -1 } }
    ]);

    res.status(200).json({
      success: true,
      data: divisions
    });
  } catch (error) {
    res.status(500).json({ success: false, message: "Failed to fetch division stats" });
  }
};

// Get monthly attendance report
exports.getMonthlyAttendance = async (req, res) => {
  try {
    const { year, month } = req.params;
    const startDate = new Date(`${year}-${month}-01`);
    const endDate = new Date(startDate.getFullYear(), startDate.getMonth() + 1, 0);

    const attendance = await Attendance.find({
      date: {
        $gte: startDate,
        $lte: endDate
      }
    }).populate("member");

    const daily = {};
    attendance.forEach((record) => {
      const day = new Date(record.date).getDate();
      if (!daily[day]) daily[day] = { present: 0, absent: 0 };
      if (record.status === "Present") daily[day].present++;
      else daily[day].absent++;
    });

    res.status(200).json({
      success: true,
      month,
      year,
      daily,
      total: attendance.length
    });
  } catch (error) {
    res.status(500).json({ success: false, message: "Failed to fetch monthly report" });
  }
};

// Get general reports data
exports.getReports = async (req, res) => {
  try {
    const totalMembers = await Member.countDocuments();
    const totalAttendance = await Attendance.countDocuments();
    
    const recentAttendance = await Attendance.find()
      .sort({ date: -1 })
      .limit(10)
      .populate("member");

    const divisions = await Member.aggregate([
      {
        $group: {
          _id: "$division",
          count: { $sum: 1 }
        }
      }
    ]);

    res.status(200).json({
      success: true,
      totalMembers,
      totalAttendance,
      divisions,
      recentAttendance
    });
  } catch (error) {
    res.status(500).json({ success: false, message: "Failed to fetch reports" });
  }
};

// Export attendance report (JSON - can be extended to PDF)
exports.exportAttendanceReport = async (req, res) => {
  try {
    const { format } = req.params;
    const attendance = await Attendance.find().populate("member");

    if (format === "json") {
      res.status(200).json({
        success: true,
        data: attendance
      });
    } else if (format === "csv") {
      // Simple CSV format
      let csv = "Date,Member,Status\n";
      attendance.forEach((record) => {
        const memberName = record.member?.fullName || "Unknown";
        csv += `${new Date(record.date).toISOString()},${memberName},${record.status}\n`;
      });
      res.setHeader("Content-Type", "text/csv");
      res.setHeader("Content-Disposition", "attachment; filename=attendance-report.csv");
      res.send(csv);
    } else {
      res.status(400).json({ success: false, message: "Unsupported format" });
    }
  } catch (error) {
    res.status(500).json({ success: false, message: "Failed to export report" });
  }
};
