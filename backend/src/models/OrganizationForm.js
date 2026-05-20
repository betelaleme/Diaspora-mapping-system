import mongoose from "mongoose";

const orgFormSchema = new mongoose.Schema({
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    organizationName: String,
    country: String,
    sector: String,
    contactPerson: String,
    phone: String,
    submittedAt: { type: Date, default: Date.now }
});

export default mongoose.model("OrganizationForm", orgFormSchema);