const express = require("express");
const router = express.Router();

// Controller that handles company registration
const { registerCompany } = require("../controllers/companyRegistrationController");

// POST /register-company
// This route allows a company to submit their registration form
router.post("/register-company", registerCompany);

module.exports = router;