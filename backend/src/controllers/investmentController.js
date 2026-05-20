const Investment = require("../models/InvestmentModel");
const User = require("../models/userModel");

// Admin posts new investment
const postInvestment = async (req, res) => {
    try {
        const { title, description } = req.body;
        const newInvestment = new Investment({
            title,
            description,
            postedBy: req.user._id,
            approved: false
        });
        await newInvestment.save();
        res.status(201).json({ message: "Investment posted, waiting for approval", investment: newInvestment });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

// Super-admin approve/unapprove
const toggleApproveInvestment = async (req, res) => {
    try {
        const investment = await Investment.findById(req.params.id);
        if (!investment) return res.status(404).json({ message: "Investment not found" });

        investment.approved = !investment.approved;
        await investment.save();

        res.json({ message: `Investment ${investment.approved ? "approved" : "unapproved"}`, investment });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

// User adds to My Investments
const addToMyInvestments = async (req, res) => {
    try {
        // Find the investment by its ID
        const investment = await Investment.findById(req.params.id);
        if (!investment) return res.status(404).json({ message: "Investment not found" });
        if (!investment.approved) return res.status(403).json({ message: "Investment not approved yet" });

        // Find the user making the request
        const user = await User.findById(req.user.id); // use req.user.id from JWT

        if (!user) return res.status(404).json({ message: "User not found" });

        // Add investment to user's myInvestments array if not already added
        if (!user.myInvestments.includes(investment._id)) {
            user.myInvestments.push(investment._id);
            await user.save();
        }

        // Add user to investment's participants array if not already added
        if (!investment.participants.includes(user._id)) {
            investment.participants.push(user._id);
            await investment.save();
        }

        res.json({ message: "Investment added to My Investments", investment });

    } catch (err) {
        console.error("Error adding investment to user:", err);
        res.status(500).json({ error: "Server error" });
    }
};


// Get all approved investments
const getApprovedInvestments = async (req, res) => {
    try {
        const investments = await Investment.find({ approved: true }).populate("postedBy", "name");
        res.json(investments);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

// Get single investment details
const getInvestmentById = async (req, res) => {
    try {
        const investment = await Investment.findById(req.params.id)
            .populate("postedBy", "name")
            .populate("participants", "name email");
        if (!investment) return res.status(404).json({ message: "Investment not found" });
        res.json(investment);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

// Export all methods at the end
module.exports = {
    postInvestment,
    toggleApproveInvestment,
    addToMyInvestments,
    getApprovedInvestments,
    getInvestmentById
};
