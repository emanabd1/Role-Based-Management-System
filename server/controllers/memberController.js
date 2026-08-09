const Member = require("../models/Member");

const getMembers = async (req, res, next) => {
  try {
    const members = await Member.find().sort({
      createdAt: -1
    });

    res.status(200).json({
      success: true,
      count: members.length,
      members
    });
  } catch (error) {
    next(error);
  }
};

const getMemberById = async (req, res, next) => {
  try {
    const member = await Member.findById(req.params.id);

    if (!member) {
      return res.status(404).json({
        success: false,
        message: "Member not found."
      });
    }

    res.status(200).json({
      success: true,
      member
    });
  } catch (error) {
    next(error);
  }
};

const createMember = async (req, res, next) => {
  try {
    const {
      fullName,
      email,
      division,
      year
    } = req.body;

    const member = await Member.create({
      fullName,
      email: email.toLowerCase().trim(),
      division,
      year
    });

    res.status(201).json({
      success: true,
      message: "Member created successfully.",
      member
    });
  } catch (error) {
    next(error);
  }
};

const updateMember = async (req, res, next) => {
  try {
    const {
      fullName,
      email,
      division,
      year
    } = req.body;

    const member = await Member.findByIdAndUpdate(
      req.params.id,
      {
        fullName,
        email: email.toLowerCase().trim(),
        division,
        year
      },
      {
        new: true,
        runValidators: true
      }
    );

    if (!member) {
      return res.status(404).json({
        success: false,
        message: "Member not found."
      });
    }

    res.status(200).json({
      success: true,
      message: "Member updated successfully.",
      member
    });
  } catch (error) {
    next(error);
  }
};

const deleteMember = async (req, res, next) => {
  try {
    const member = await Member.findByIdAndDelete(
      req.params.id
    );

    if (!member) {
      return res.status(404).json({
        success: false,
        message: "Member not found."
      });
    }

    res.status(200).json({
      success: true,
      message: "Member deleted successfully."
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getMembers,
  getMemberById,
  createMember,
  updateMember,
  deleteMember
};