const express = require("express");
const router = express.Router();
const authController = require("../controllers/authController");
const authMiddleware = require("../middlewares/authMiddleware");
const upload = require("../middlewares/upload");


// ------------------ PUBLIC ROUTES ------------------

// Signup & Email Verification
router.post("/signup", authController.signup);
router.get("/verify-email/:id/:token", authController.verifyEmail);

// Login & Logout
router.post("/login", authController.login);
router.post("/logout", authController.logout);

// Get current logged-in user
router.get("/me", authMiddleware(), authController.me);

// Forgot Password / Reset Password
router.post("/forgot-password", authController.forgotPassword);
router.post("/reset-password/:id/:token", authController.resetPassword);

// Update-profile
router.put("/update-profile", authMiddleware(), upload.single("profilePic"), authController.updateProfile);

// ------------------ ADMIN ROUTES ------------------

// Get all accounts (superadmin only)
router.get("/accounts", authMiddleware(["superadmin"]), authController.accounts);

// Approve user (superadmin only)
router.patch("/approve/:id", authMiddleware(["superadmin"]), authController.approval);

// Delete user account (superadmin only)
router.delete("/delete-account/:id", authMiddleware(["superadmin"]), authController.deleteAccount);

module.exports = router;
