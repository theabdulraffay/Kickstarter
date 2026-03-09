const express = require("express");
const router = express.Router();

/**
 * Payments Routes
 */

// Initiate a payment process for a pledge
router.post("/payments/checkout", (req, res) => { });

// Handle payment provider webhooks/callbacks
router.post("/payments/webhook", (req, res) => { });

module.exports = router;