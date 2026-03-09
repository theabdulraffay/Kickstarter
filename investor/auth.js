const express = require("express");
const router = express.Router();

/**
 * Auth Routes
 */

// Create a new account
router.post("/auth/register", (req, res) => {
    res.send('hehehe');
}); router.get("/auth/register", (req, res) => {
    res.send('hehehe');
});

// Authenticate user
router.post("/auth/login", (req, res) => { });

// Logout user
router.post("/auth/logout", (req, res) => { });


/**
 * User Routes
 */

// Get logged-in user profile
router.get("/users/me", (req, res) => { });

// Update user profile
router.put("/users/me", (req, res) => { });


module.exports = router;