import api from "./api";

export const getProfilesGeoJSON = (filters = {}) =>
    api.get("/api/profiles/geojson", { params: filters });