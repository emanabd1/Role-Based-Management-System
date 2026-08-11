const bcrypt = require("bcryptjs");
const User = require("../models/User");
const Member = require("../models/Member"); // <-- Added Member model import
const generateToken = require("../utils/generateToken");

const signup = async (req, res, next) => {
  try {
    const {
      fullName,
      email,
      password,
      division,
      year
    } = req.body;

    const normalizedEmail = email.toLowerCase().trim();

    const existingUser = await User.findOne({
      email: normalizedEmail
    });

    if (existingUser) {
      return res.status(409).json({
        success: false,
        message: "Email is already registered."
      });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    // Create the system User account
    const user = await User.create({
      fullName,
      email: normalizedEmail,
      password: hashedPassword,
      division,
      year,
      role: "User"
    });

    // Automatically create a matching Member record so they appear in Member management
    await Member.create({
      fullName,
      email: normalizedEmail,
      division,
      year
    });

    const token = generateToken(user);

    res.status(201).json({
      success: true,
      message: "Signup successful.",
      token,
      user: {
        id: user._id,
        fullName: user.fullName,
        email: user.email,
        division: user.division,
        year: user.year,
        role: user.role
      }
    });
  } catch (error) {
    next(error);
  }
};

const login = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({
      email: email.toLowerCase().trim()
    }).select("+password");

    if (!user) {
      return res.status(401).json({
        success: false,
        message: "Invalid email or password."
      });
    }

    const passwordCorrect = await bcrypt.compare(
      password,
      user.password
    );

    if (!passwordCorrect) {
      return res.status(401).json({
        success: false,
        message: "Invalid email or password."
      });
    }

    const token = generateToken(user);

    res.status(200).json({
      success: true,
      message: "Login successful.",
      token,
      user: {
        id: user._id,
        fullName: user.fullName,
        email: user.email,
        division: user.division,
        year: user.year,
        role: user.role
      }
    });
  } catch (error) {
    next(error);
  }
};

const logout = async (req, res) => {
  res.status(200).json({
    success: true,
    message: "Logout successful. Remove the token on the client."
  });
};

module.exports = {
  signup,
  login,
  logout
};