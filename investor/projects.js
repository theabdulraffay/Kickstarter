const express = require("express");
const router = express.Router();


router.get("/projects", (req, res) => { });

router.get("/projects/trending", (req, res) => { });

router.get("/projects/:projectId", (req, res) => { });

router.get("/categories/:categoryId/projects", (req, res) => { });

module.exports = router;