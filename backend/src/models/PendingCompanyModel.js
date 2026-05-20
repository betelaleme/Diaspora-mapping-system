const mongoose = require("mongoose");

const PendingCompanySchema = new mongoose.Schema({
    organizationName: { type: String, required: true },
    country: String,
    city: String,
    organizationType: String,
    dateOfEstablishment: Date,
    address: String,
    email: String,
    phone: String,
    numberOfMembers: Number,
    briefDescription: String,
    status: { type: String, default: "Pending" },
    director: {
        name: String,
        fatherName: String,
        grandfatherName: String,
        contact: String,
        email: String,
        phone: String,
    },
}, { timestamps: true });

module.exports = mongoose.model("PendingCompany", PendingCompanySchema);