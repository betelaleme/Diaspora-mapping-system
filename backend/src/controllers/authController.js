const User = require("../models/userModel");
const Investment = require("../models/InvestmentModel");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const crypto = require("crypto");
const sendEmail = require("../utils/sendEmail");
const Token = require("../models/token");


const signup = async (req, res) => {
  let { name, email, password, role } = req.body;
  email = email.trim();
  password = password.trim();

  try {
    const userExists = await User.findOne({ email });
    if (userExists)
      return res.status(400).json({ message: "Email already registered" });

    const userRole =
      role && (role === "admin" || role === "member" || role === "superadmin")
        ? role
        : "user";

    const newUser = new User({
      name,
      email,
      password,
      role: userRole,
    });

    await newUser.save();

    // Create verification token
    await Token.findOneAndDelete({ userId: newUser._id }); // remove old token

    const verificationToken = crypto.randomBytes(32).toString("hex");

    const newToken = new Token({
      userId: newUser._id,
      token: verificationToken,
      purpose: "emailVerification",
    });

    const savedToken = await newToken.save();
    console.log("Token saved:", savedToken);

    // Send verification email
    const verifyUrl = `${process.env.FRONTEND_URL}/verify-email/${newUser._id}/${encodeURIComponent(verificationToken)}`;
    await sendEmail(
      newUser.email,
      "Verify your email",
      `Click here to verify: ${verifyUrl}\n\nLink will expire in 1 hour.`
    );

    res.status(201).json({
      message: "User registered. Please check your email to verify your account.",
    });
  } catch (error) {
    console.log("Unable to signup: ", error);
    res.status(500).json({ message: "Server error" });
  }
};

const verifyEmail = async (req, res) => {
  const { id, token } = req.params; // id = userId from the link

  try {
    // Find the token in DB, purpose must be emailVerification
    const verificationToken = await Token.findOne({
      userId: id,
      token: token,
      purpose: "emailVerification",
    });

    if (!verificationToken)
      return res.status(400).json({ message: "Invalid or expired verification link" });

    // Find the user
    const user = await User.findById(id);
    if (!user) return res.status(404).json({ message: "User not found" });

    // Set user as verified
    user.isVerified = true;
    await user.save();

    // Delete the token after successful verification
    await verificationToken.deleteOne();

    res.status(200).json({ message: "Email verified successfully. You can now log in." });
  } catch (error) {
    console.log("Verify Email Error:", error);
    res.status(500).json({ message: "Server error" });
  }
};

const forgotPassword = async (req, res) => {
  const { email } = req.body;

  try {
    const user = await User.findOne({ email });
    if (!user) return res.status(404).json({ message: "User not found" });

    // Delete any old tokens
    await Token.findOneAndDelete({ userId: user._id });

    // Create reset token
    const token = crypto.randomBytes(32).toString("hex");
    const resetToken = new Token({
      userId: user._id,
      token,
      purpose: "passwordReset",
    });
    await resetToken.save();

    const resetUrl = `${process.env.FRONTEND_URL}/reset-password/${user._id}/${token}`;

    const message = `
      <div style="font-family: Arial, sans-serif; background-color: #f9fafb; padding: 20px;">
        <div style="max-width: 600px; margin: auto; background-color: #ffffff; border-radius: 8px; padding: 20px; box-shadow: 0 4px 6px rgba(0,0,0,0.1);">
          <p style="font-size: 16px; color: #111827;"><strong>Hello! ${user.name}</strong>,</p>
          
          <p style="font-size: 16px; color: #111827;">You requested to reset your password. Click the link below to reset it:</p>
          
          <div style="text-align: center; margin: 20px 0;">
            <a href="${resetUrl}" 
              style="display: inline-block; background-color: #3b82f6; color: #ffffff; text-decoration: none; padding: 10px 20px; border-radius: 6px; font-weight: 500;">
              Click here
            </a>
          </div>
          
          <p style="font-size: 14px; color: #6b7280; margin-top: 20px;">
            If you didn't request this, please ignore this email.
          </p>
          
          <p style="font-size: 16px; color: #111827; margin-top: 20px;">Thanks, DMS</p>
        </div>
      </div>
    `;

    await sendEmail(user.email, "Password Reset", message);

    res.status(200).json({ message: "Password reset link sent to your email." });

  } catch (error) {
    console.log("Forgot Password Error: ", error);
    res.status(500).json({ message: "Server error" });
  }
};

const resetPassword = async (req, res) => {
  const { id, token } = req.params;
  const { password } = req.body;

  try {
    const resetToken = await Token.findOne({ userId: id, token, purpose: "passwordReset" });
    if (!resetToken) return res.status(400).json({ message: "Invalid or expired token" });

    const user = await User.findById(id);
    if (!user) return res.status(404).json({ message: "User not found" });

    user.password = password; // will be hashed by userModel pre-save
    await user.save();

    // Delete token after use
    await resetToken.deleteOne();

    res.status(200).json({ message: "Password has been reset successfully" });

  } catch (error) {
    console.log("Reset Password Error: ", error);
    res.status(500).json({ message: "Server error" });
  }
};

const login = async (req, res) => {
  let { email, password } = req.body;
  email = email.trim();
  password = password.trim();

  try {
    const user = await User.findOne({ email });
    if (!user) return res.status(400).json({ message: "Invalid credentials" });

    // Check if user account is approved (for admin/member roles)
    if (user.isApproved === false)
      return res.status(400).json({ message: "Account is not approved" });

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(400).json({ message: "Invalid credentials" });

    // Generate JWT token
    let token
    try {
      token = jwt.sign(
        { id: user._id, role: user.role, name: user.name },
        process.env.JWT_SECRET,
        { expiresIn: "1h" }
      );
    } catch (error) {
      console.error("Error generating token:", error);
    }

    // Set token as cookie
    res.cookie("token", token, {
      httpOnly: true,
      secure: false,
      sameSite: "lax",
      maxAge: 24 * 60 * 60 * 1000,
      path: "/",
    });

    res.status(201).json({
      message: "Logged in successfully",
      user: { name: user.name, role: user.role },
    });
  } catch (error) {
    console.log("Server Error:", error);
    res.status(500).json({ message: "Server error" });
  }
};

const logout = async (req, res) => {
  res.clearCookie("token");
  res.json({ message: "Logged out successfully" });
};

const approval = async (req, res) => {
  const userId = req.params.id;
  try {
    // Verify that the requester is a superadmin
    if (req.user.role !== "superadmin") {
      return res.status(403).json({
        message: "Access denied. Only superadmins can approve users.",
      });
    }

    // Find the user to be approved
    const user = await User.findById(userId);
    if (!user) {
      return res.status(404).json({ message: "User not found." });
    }

    user.isApproved = true;
    await user.save();

    res
      .status(200)
      .json({ message: `${user.name} has been approved successfully.` });
  } catch (error) {
    console.error("Error approving user:", error);
    res.status(500).json({ message: "Internal server error." });
  }
};

const me = async (req, res) => {
  console.log("JWT decoded user:", req.user); // <-- check this
  try {
    const user = await User.findById(req.user.id)
      .select("-password")
      .populate("myInvestments")
      .populate("myInvestments.postedBy", "name");

    if (!user) return res.status(404).json({ message: "User not found" });

    res.status(200).json({ user });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};

const accounts = async (req, res) => {
  try {
    const users = await User.find({ role: { $ne: "superadmin" } }); // Exclude superadmin
    if (!users || users.length === 0) {
      return res.status(404).json({ message: "No accounts found" });
    }

    res.status(200).json({ users: users });
  } catch (error) {
    console.error("Error fetching users:", error);
    res.status(500).json({ message: "Server error" });
  }
};

const deleteAccount = async (req, res) => {
  const { id } = req.params;
  console.log("id : ", id);
  try {
    if (req.user.role !== "superadmin") {
      return res.status(403).json({
        message: "Access denied. Only superadmins can approve users.",
      });
    }

    const user = await User.findByIdAndDelete(id);
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }
    res.status(200).json({ message: "Account deleted successfully" });
  } catch (error) {
    console.log("Error deleting account : ", error);
    res.status(500).json({ message: "Server error" });
  }
};

// Update user profile (name, profilePic, diasporaInfo, companyInfo)
const updateProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user.id);
    if (!user) return res.status(404).json({ message: "User not found" });

    // Update fields from body
    if (req.body.name) user.name = req.body.name;
    if (req.body.diasporaInfo) user.diasporaInfo = req.body.diasporaInfo;
    if (req.body.companyInfo) user.companyInfo = req.body.companyInfo;

    // If file is uploaded
    if (req.file) {
      user.profilePic = `/uploads/${req.file.filename}`;
    }

    await user.save();

    res.status(200).json({
      success: true,
      message: "Profile updated successfully",
      user,
    });
  } catch (error) {
    console.error("Update Profile Error:", error);
    res.status(500).json({ message: "Server error" });
  }
};

module.exports = {
  signup,
  verifyEmail,
  login,
  logout,
  forgotPassword,
  resetPassword,
  approval,
  accounts,
  deleteAccount,
  me,
  updateProfile,
};