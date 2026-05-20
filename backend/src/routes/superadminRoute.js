const express = require("express");
const router = express.Router();
const superadminController = require("../controllers/superadminController");

// Get all pending companies
router.get("/pending-companies", superadminController.getPendingCompanies);

// Approve a company
router.post("/approve-company/:id", superadminController.approveCompany);

// Reject a company
router.post("/reject-company/:id", superadminController.rejectCompany);

module.exports = router;