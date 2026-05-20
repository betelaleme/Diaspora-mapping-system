const mongoose = require("mongoose");

const profileSchema = new mongoose.Schema({
    name: { type: String, required: true },
    country: { type: String, required: true },
    skills: { type: [String], default: [] },
    location: {
        type: { type: String, enum: ["Point"], default: "Point" },
        coordinates: { type: [Number], default: [0, 0] }, // [lng, lat]
    },
});

profileSchema.index({ location: "2dsphere" });

module.exports = mongoose.model("Profile", profileSchema);