const express = require("express");
const router = express.Router();
const { getProfilesGeoJSON } = require("../controllers/profileController");

// Example: /api/profiles/geojson?country=Ethiopia&skill=Developer
router.get("/geojson", authMiddleware(["admin", "super-admin"]), getProfilesGeoJSON);

module.exports = router;