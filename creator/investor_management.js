const express = require("express");
const router = express.Router();

/**
 * Project Backers & Analytics Routes
 */

// Get all users who backed a project
router.get("/projects/:projectId/backers", (req, res) => { });

// Get funding statistics and pledge trends for a project
router.get("/projects/:projectId/analytics", (req, res) => { });

module.exports = router;