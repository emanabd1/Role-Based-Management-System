const validateEmail = (email) => {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
};

const validateSignup = (req, res, next) => {
  const {
    fullName,
    email,
    password,
    confirmPassword,
    division,
    year
  } = req.body;

  if (
    !fullName ||
    !email ||
    !password ||
    !confirmPassword ||
    !division ||
    !year
  ) {
    return res.status(400).json({
      success: false,
      message: "All fields are required."
    });
  }

  if (!validateEmail(email)) {
    return res.status(400).json({
      success: false,
      message: "Please provide a valid email address."
    });
  }

  if (password.length < 8) {
    return res.status(400).json({
      success: false,
      message: "Password must be at least 8 characters."
    });
  }

  if (password !== confirmPassword) {
    return res.status(400).json({
      success: false,
      message: "Passwords do not match."
    });
  }

  next();
};

const validateLogin = (req, res, next) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({
      success: false,
      message: "Email and password are required."
    });
  }

  if (!validateEmail(email)) {
    return res.status(400).json({
      success: false,
      message: "Please provide a valid email address."
    });
  }

  next();
};

const validateMember = (req, res, next) => {
  const {
    fullName,
    email,
    division,
    year
  } = req.body;

  if (!fullName || !email || !division || !year) {
    return res.status(400).json({
      success: false,
      message: "All member fields are required."
    });
  }

  if (!validateEmail(email)) {
    return res.status(400).json({
      success: false,
      message: "Please provide a valid email address."
    });
  }

  next();
};

const validateAttendance = (req, res, next) => {
  const {
    member,
    date,
    status
  } = req.body;

  if (!member || !date || !status) {
    return res.status(400).json({
      success: false,
      message: "Member, date and status are required."
    });
  }

  if (!["Present", "Absent"].includes(status)) {
    return res.status(400).json({
      success: false,
      message: "Status must be Present or Absent."
    });
  }

  next();
};

module.exports = {
  validateSignup,
  validateLogin,
  validateMember,
  validateAttendance
};