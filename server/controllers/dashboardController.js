// controllers/dashboardController.js
const Member = require("../models/Member");
const User = require("../models/User");

const getDashboardStats = async (req, res, next) => {
    try {
        const totalMembers = await Member.countDocuments();
        const totalUsers = await User.countDocuments();
        const supervisorsCount = await User.countDocuments({ role: "Supervisor" });
        const adminsCount = await User.countDocuments({ role: "Admin" });

        res.status(200).json({
            success: true,
            stats: {
                totalMembers,
                totalUsers,
                supervisorsCount,
                adminsCount
            }
        });
    } catch (error) {
        next(error);
    }
};

module.exports = { getDashboardStats };