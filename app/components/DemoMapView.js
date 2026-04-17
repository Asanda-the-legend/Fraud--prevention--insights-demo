"use client";

import { GoogleMap, Marker } from "@react-google-maps/api";
import { useGoogleMaps } from "../utils/googleMapsLoader";

export default function DemoMapView({ claims = [] }) {
  const { isLoaded } = useGoogleMaps();

  if (!isLoaded) return <p>Loading map…</p>;

  return (
    <GoogleMap
      mapContainerStyle={{ width: "100%", height: "400px" }}
      center={{ lat: -26.2041, lng: 28.0473 }}
      zoom={10}
    >
      {claims
        .filter((c) => c.lat && c.lng)
        .map((c) => (
          <Marker key={c.id} position={{ lat: c.lat, lng: c.lng }} />
        ))}
    </GoogleMap>
  );
}