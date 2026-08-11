// Update user role (Admin only)
const updateUserRole = async (req, res, next) => {
    try {
        const { id } = req.params; // User ID
        const { role } = req.body; // "Admin", "Supervisor", "User"

        if (!["Admin", "Supervisor", "User"].includes(role)) {
            return res.status(400).json({ success: false, message: "Invalid role specified." });
        }

        const updatedUser = await User.findByIdAndUpdate(
            id,
            { role },
            { new: true, runValidators: true }
        ).select("-password");

        if (!updatedUser) {
            return res.status(404).json({ success: false, message: "User not found." });
        }

        res.status(200).json({
            success: true,
            message: `User role updated to ${role} successfully.`,
            user: updatedUser
        });
    } catch (error) {
        next(error);
    }
};