const express = require("express");
const router = express.Router();


router.post("/projects", (req, res) => { });

router.put("/projects/:projectId", (req, res) => { });

router.get("/users/me/projects", (req, res) => { });

router.delete("/projects/:projectId", (req, res) => { });

module.exports = router;