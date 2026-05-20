import { useEffect, useState } from "react";
import { MapContainer, TileLayer, Marker, Popup, useMap } from "react-leaflet";
import MarkerClusterGroup from "react-leaflet-cluster"; // <- new cluster library
import L from "leaflet";
import { getProfilesGeoJSON } from "../services/profileService";
import "leaflet/dist/leaflet.css";
import '../libraries/leaflet-heat.js';

// Fix default marker icon issue
import iconUrl from "leaflet/dist/images/marker-icon.png";
import iconShadow from "leaflet/dist/images/marker-shadow.png";
let DefaultIcon = L.icon({ iconUrl, shadowUrl: iconShadow });
L.Marker.prototype.options.icon = DefaultIcon;

// Heatmap component
function HeatmapLayer({ points }) {
  const map = useMap();

  useEffect(() => {
    if (!points.length) return;

    const heatLayer = L.heatLayer(
      points.map(([lat, lng]) => [lat, lng, 0.5]),
      { radius: 25, blur: 15, maxZoom: 17 }
    ).addTo(map);

    return () => map.removeLayer(heatLayer);
  }, [points, map]);

  return null;
}

export default function MapView({ filters }) {
  const [profiles, setProfiles] = useState([]);

  useEffect(() => {
    const loadProfiles = async () => {
      try {
        const { data } = await getProfilesGeoJSON(filters);
        setProfiles(data.features);
      } catch (err) {
        console.error("Failed to fetch profiles", err.message);
      }
    };
    loadProfiles();
  }, [filters]);

  const heatPoints = profiles.map((p) => [
    p.geometry.coordinates[1],
    p.geometry.coordinates[0],
  ]);

  return (
    <MapContainer center={[20, 0]} zoom={2} style={{ height: "600px", width: "100%" }}>
      <TileLayer
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OSM contributors</a>'
      />

      {/* Marker clustering */}
      <MarkerClusterGroup>
        {profiles.map((profile) => (
          <Marker
            key={profile.properties.id}
            position={[
              profile.geometry.coordinates[1],
              profile.geometry.coordinates[0],
            ]}
          >
            <Popup>
              <b>{profile.properties.name}</b>
              <br />
              {profile.properties.country}
              <br />
              {profile.properties.skills}
            </Popup>
          </Marker>
        ))}
      </MarkerClusterGroup>

      {/* Heatmap */}
      <HeatmapLayer points={heatPoints} />
    </MapContainer>
  );
}