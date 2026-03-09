const express = require("express");
const router = express.Router();

/**
 * Project Media Routes
 */

// Upload images or videos for a project
router.post("/projects/:projectId/media", (req, res) => { });

// Remove uploaded media
router.delete("/projects/:projectId/media/:mediaId", (req, res) => { });

module.exports = router;