import { useState } from "react";
import Map, { Marker } from "react-map-gl";
import "mapbox-gl/dist/mapbox-gl.css";

export default function MapDemo() {
  const [coordinates, setCoordinates] = useState([ -0.1276, 51.5072 ]); // Default London
  const [address, setAddress] = useState("");

  const handleSearch = async () => {
    const res = await fetch(
      `https://api.mapbox.com/geocoding/v5/mapbox.places/${encodeURIComponent(address)}.json?access_token=${process.env.NEXT_PUBLIC_MAPBOX_KEY}`
    );
    const data = await res.json();
    if (data.features && data.features.length > 0) {
      const [lng, lat] = data.features[0].center;
      setCoordinates([lng, lat]);
    }
  };

  return (
    <div>
      <h2>Map & Address Search</h2>
      <input
        type="text"
        placeholder="Enter address"
        value={address}
        onChange={(e) => setAddress(e.target.value)}
      />
      <button onClick={handleSearch}>Search</button>
      <p>Coordinates: {coordinates[1]}, {coordinates[0]}</p>

      <Map
        mapboxAccessToken={process.env.NEXT_PUBLIC_MAPBOX_KEY}
        initialViewState={{
          longitude: coordinates[0],
          latitude: coordinates[1],
          zoom: 12
        }}
        style={{ width: "100%", height: 500 }}
        mapStyle="mapbox://styles/mapbox/streets-v11"
      >
        <Marker longitude={coordinates[0]} latitude={coordinates[1]} color="red" />
      </Map>
    </div>
  );
}
