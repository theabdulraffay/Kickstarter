const express = require("express");
const router = express.Router();

/**
 * Project Comments Routes
 */

// Add a comment to a project
router.post("/projects/:projectId/comments", (req, res) => { });

// Get all comments for a project
router.get("/projects/:projectId/comments", (req, res) => { });

// Delete a comment (author or admin only)
router.delete("/comments/:commentId", (req, res) => { });

module.exports = router;