const express = require("express");
const router = express.Router();

/**
 * Admin User Management Routes
 */

// List all users
router.get("/admin/users", (req, res) => { });

// Suspend a user account
router.put("/admin/users/:userId/suspend", (req, res) => { });

// Permanently delete a user
router.delete("/admin/users/:userId", (req, res) => { });

module.exports = router;