const Profile = require("../models/Profile Model");

// Get profiles as GeoJSON for map
const getProfilesGeoJSON = async (req, res) => {
    try {
        const filters = {};

        if (req.query.country) filters.country = req.query.country;
        if (req.query.skill) filters.skills = { $in: [req.query.skill] };

        const profiles = await Profile.find(filters);

        const geoJSON = {
            type: "FeatureCollection",
            features: profiles.map((p) => ({
                type: "Feature",
                geometry: {
                    type: "Point",
                    coordinates: p.location.coordinates,
                },
                properties: {
                    id: p._id,
                    name: p.name,
                    country: p.country,
                    skills: p.skills.join(", "),
                },
            })),
        };

        res.json(geoJSON);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Server error" });
    }
};

module.exports = { getProfilesGeoJSON };