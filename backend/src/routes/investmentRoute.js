const express = require("express");
const router = express.Router();
const investmentController = require("../controllers/investmentController");
const authMiddleware = require("../middlewares/authMiddleware");

// Admin posts new investment
router.post("/", authMiddleware(["admin"]), investmentController.postInvestment);

// Super-admin approve/unapprove
router.patch("/:id/approve", authMiddleware(["superadmin"]), investmentController.toggleApproveInvestment);

// User adds to My Investments
router.post("/:id/add", authMiddleware(["user"]), investmentController.addToMyInvestments);

// Get all approved investments
router.get("/", authMiddleware(), investmentController.getApprovedInvestments);

// Get single investment details
router.get("/:id", authMiddleware(), investmentController.getInvestmentById);

module.exports = router;