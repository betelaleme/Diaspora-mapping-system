import crypto from "crypto";
import Token from "../models/token.js";
import User from "../models/userModel.js";
import MemberForm from "../models/MemberForm.js";
import OrganizationForm from "../models/OrganizationForm.js";
import sendEmail from "../utils/sendEmail.js";

// 1. Super Admin sends form link
export const sendFormLink = async (req, res) => {
    try {
        const { userId } = req.params;
        const user = await User.findById(userId);
        if (!user) return res.status(404).json({ message: "User not found" });

        const token = crypto.randomBytes(32).toString("hex");
        await Token.create({
            userId: user._id,
            token,
            purpose: "userForm",
            expiresAt: Date.now() + 1000 * 60 * 60 * 24 // 24h
        });

        const formLink = `${process.env.FRONTEND_URL}/fill-form/${user._id}/${token}`;
        await sendEmail(
            user.email,
            "Complete Your Registration",
            `Hello, please complete your registration: ${formLink}`
        );

        res.json({ message: "Form link sent successfully" });
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Server error" });
    }
};

// 2. User submits form
export const submitForm = async (req, res) => {
    try {
        const { userId, token } = req.params;
        const formData = req.body;

        const validToken = await Token.findOne({ userId, token, purpose: "userForm" });
        if (!validToken || validToken.expiresAt < Date.now()) {
            return res.status(400).json({ message: "Invalid or expired form link" });
        }

        const user = await User.findById(userId);
        if (!user) return res.status(404).json({ message: "User not found" });

        if (user.role === "member") {
            await MemberForm.create({ userId, ...formData });
        } else if (user.role === "admin") {
            await OrganizationForm.create({ userId, ...formData });
        }

        user.formCompleted = true;
        await user.save();

        await validToken.deleteOne();

        res.json({ message: "Form submitted successfully, awaiting admin approval" });
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Server error" });
    }
};