const express = require("express");

const protect = require("../middleware/authMiddleware");
const authorize = require("../middleware/roleMiddleware");

const {
  validateMember
} = require("../middleware/validationMiddleware");

const {
  getMembers,
  getMemberById,
  createMember,
  updateMember,
  deleteMember
} = require("../controllers/memberController");

const router = express.Router();

router.get(
  "/",
  protect,
  authorize("Admin", "Supervisor", "User"),
  getMembers
);

router.get(
  "/:id",
  protect,
  authorize("Admin", "Supervisor", "User"),
  getMemberById
);

router.post(
  "/",
  protect,
  authorize("Admin", "Supervisor"),
  validateMember,
  createMember
);

router.put(
  "/:id",
  protect,
  authorize("Admin", "Supervisor"),
  validateMember,
  updateMember
);

router.delete(
  "/:id",
  protect,
  authorize("Admin"),
  deleteMember
);

module.exports = router;