const Attendance = require("../models/Attendance");
const Member = require("../models/Member");

const getAttendance = async (req, res, next) => {
  try {
    const records = await Attendance.find()
      .populate("member", "fullName email division year")
      .sort({
        date: -1
      });

    res.status(200).json({
      success: true,
      count: records.length,
      attendance: records
    });
  } catch (error) {
    next(error);
  }
};

const markAttendance = async (req, res, next) => {
  try {
    const {
      member,
      date,
      status
    } = req.body;

    const memberExists = await Member.findById(member);

    if (!memberExists) {
      return res.status(404).json({
        success: false,
        message: "Member not found."
      });
    }

    const attendance = await Attendance.create({
      member,
      date,
      status
    });

    const populatedAttendance =
      await attendance.populate(
        "member",
        "fullName email division year"
      );

    res.status(201).json({
      success: true,
      message: "Attendance marked successfully.",
      attendance: populatedAttendance
    });
  } catch (error) {
    next(error);
  }
};

const updateAttendance = async (req, res, next) => {
  try {
    const {
      member,
      date,
      status
    } = req.body;

    const attendance =
      await Attendance.findByIdAndUpdate(
        req.params.id,
        {
          member,
          date,
          status
        },
        {
          new: true,
          runValidators: true
        }
      ).populate(
        "member",
        "fullName email division year"
      );

    if (!attendance) {
      return res.status(404).json({
        success: false,
        message: "Attendance record not found."
      });
    }

    res.status(200).json({
      success: true,
      message: "Attendance updated successfully.",
      attendance
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getAttendance,
  markAttendance,
  updateAttendance
};