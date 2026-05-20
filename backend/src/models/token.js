const mongoose = require("mongoose");
const Schema = mongoose.Schema;

const tokenSchema = new Schema({
    userId: {
        type: Schema.Types.ObjectId,
        required: true,
        ref: "user",
        unique: true,
    },
    token: {
        type: String,
        required: true,
    },
    purpose: {
        type: String,
        enum: ["emailVerification", "passwordReset"], // what the token is for
        required: true,
    },
    createdAt: {
        type: Date,
        default: Date.now,
        expires: 3600, // auto-delete after 1 hour
    },
});

module.exports = mongoose.model("token", tokenSchema)