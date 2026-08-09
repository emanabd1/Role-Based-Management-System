const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
  {
    fullName: {
      type: String,
      required: true,
      trim: true
    },

    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true
    },

    password: {
      type: String,
      required: true,
      minlength: 8,
      select: false
    },

    division: {
      type: String,
      required: true,
      trim: true
    },

    year: {
      type: String,
      required: true,
      trim: true
    },

    role: {
      type: String,
      enum: ["Admin", "Supervisor", "User"],
      default: "User"
    }
  },
  {
    timestamps: true
  }
);

module.exports = mongoose.model("User", userSchema);