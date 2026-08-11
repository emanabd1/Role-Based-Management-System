const mongoose = require("mongoose");

const memberSchema = new mongoose.Schema({
    fullName: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    division: { type: String, required: true },
    year: { type: String, required: true },
    role: { 
        type: String, 
        enum: ["Admin", "Supervisor", "User"], 
        default: "User" // <-- This acts as your placeholder/default value
    }
}, { timestamps: true });

module.exports = mongoose.model("Member", memberSchema);