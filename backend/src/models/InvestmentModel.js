const mongoose = require("mongoose");

const InvestmentModelSchema = new mongoose.Schema(
    {
        title: { type: String, required: true },
        description: { type: String },
        postedBy: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
        approved: { type: Boolean, default: false },
        participants: [{ type: mongoose.Schema.Types.ObjectId, ref: "User" }],
    },
    {
        timestamps: true
    }
);

const Investment = mongoose.model("Investment", InvestmentModelSchema);
module.exports = Investment;