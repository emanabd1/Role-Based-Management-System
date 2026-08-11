const express = require("express");

const protect = require("../middleware/authMiddleware");
const authorize = require("../middleware/roleMiddleware");

const {
  createUser,
  getUsers,
  updateUser,
  deleteUser,
  getUserById,
  updateUserRole,
  getUserActivity
} = require("../controllers/userController");

const router = express.Router();

router.use(
  protect,
  authorize("Admin")
);

router.get("/", getUsers);

router.post("/", createUser);

router.get("/:id", getUserById);

router.put("/:id", updateUser);

router.put("/:id/role", updateUserRole);

router.get("/:id/activity", getUserActivity);

router.delete("/:id", deleteUser);

module.exports = router;