const express = require("express");
const router = express.Router();


router.post("/projects/:projectId/save", (req, res) => { });

router.delete("/projects/:projectId/save", (req, res) => { });

router.get("/users/me/saved-projects", (req, res) => { });

module.exports = router;