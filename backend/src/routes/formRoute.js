const express = require("express");
const { sendFormLink, submitForm } = require("../controllers/formController");
const authMiddleware = require("../middleware/authMiddleware");

const router = express.Router();

// Super Admin sends form
router.post(
    "/send-form/:userId",
    authMiddleware(["superadmin"]),
    sendFormLink
);

// User submits form (no login required, since they come from email link)
router.post("/submit-form/:userId/:token", submitForm);

module.exports = router;