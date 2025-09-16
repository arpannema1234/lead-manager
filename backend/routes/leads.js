const express = require("express");
const router = express.Router();
const {
    getLeads,
    getLead,
    createLead,
    updateLead,
    deleteLead,
    getLeadStats,
} = require("../controllers/leadController");

// @route   GET /api/leads/stats
// @desc    Get leads statistics
router.get("/stats", getLeadStats);

// @route   GET /api/leads
// @desc    Get all leads with filtering and pagination
router.get("/", getLeads);

// @route   GET /api/leads/:id
// @desc    Get single lead by ID
router.get("/:id", getLead);

// @route   POST /api/leads
// @desc    Create new lead
router.post("/", createLead);

// @route   PUT /api/leads/:id
// @desc    Update lead
router.put("/:id", updateLead);

// @route   DELETE /api/leads/:id
// @desc    Delete lead
router.delete("/:id", deleteLead);

module.exports = router;
