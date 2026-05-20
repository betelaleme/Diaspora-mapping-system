const PendingCompany = require("../models/PendingCompanyModel");
const Company = require("../models/CompanyModel");

// Fetch all pending companies
const getPendingCompanies = async (req, res) => {
    try {
        const pending = await PendingCompany.find();
        res.status(200).json({ pending });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Server error" });
    }
};

// Approve a company
const approveCompany = async (req, res) => {
    const { id } = req.params;

    try {
        const pending = await PendingCompany.findById(id);
        if (!pending) return res.status(404).json({ message: "Pending company not found" });

        // Save to live Company collection
        await Company.create(pending.toObject());

        // Remove from pending
        await PendingCompany.findByIdAndDelete(id);

        res.status(200).json({ message: "Company approved and saved successfully" });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Server error" });
    }
};

// Reject a company
const rejectCompany = async (req, res) => {
    const { id } = req.params;

    try {
        const pending = await PendingCompany.findById(id);
        if (!pending) return res.status(404).json({ message: "Pending company not found" });

        // Delete from pending collection
        await PendingCompany.findByIdAndDelete(id);

        res.status(200).json({ message: "Company rejected successfully" });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Server error" });
    }
};

module.exports = {
    getPendingCompanies,
    approveCompany,
    rejectCompany,
};