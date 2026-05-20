import mongoose from "mongoose";

const memberFormSchema = new mongoose.Schema({
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    fullName: String,
    country: String,
    profession: String,
    phone: String,
    submittedAt: { type: Date, default: Date.now }
});

export default mongoose.model("MemberForm", memberFormSchema);