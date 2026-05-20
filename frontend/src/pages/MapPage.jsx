import { useState } from "react";
import MapView from "../components/MapView";

export default function MapPage() {
  const [filters, setFilters] = useState({});

  const handleFilterChange = (e) => {
    setFilters({ ...filters, [e.target.name]: e.target.value });
  };

  return (
    <div className="p-4">
      <h1 className="text-xl font-bold mb-4">Diaspora Mapping</h1>

      {/* Filters */}
      <div className="flex gap-4 mb-4">
        <input
          type="text"
          name="country"
          placeholder="Filter by Country"
          onChange={handleFilterChange}
          className="border p-2 rounded"
        />
        <input
          type="text"
          name="skill"
          placeholder="Filter by Skill"
          onChange={handleFilterChange}
          className="border p-2 rounded"
        />
      </div>

      <MapView filters={filters} />
    </div>
  );
}