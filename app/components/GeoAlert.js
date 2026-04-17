"use client";

import { GoogleMap, Marker } from "@react-google-maps/api";
import { useGoogleMaps } from "../utils/googleMapsLoader";

export default function GeoAlert({ alert }) {
  const { isLoaded } = useGoogleMaps();

  // Guard against missing or incomplete alert data
  if (
    !alert ||
    typeof alert.lat !== "number" ||
    typeof alert.lng !== "number"
  ) {
    return (
      <div className="p-4 text-gray-600">
        No alert location available.
      </div>
    );
  }

  if (!isLoaded) {
    return <p>Loading alert map…</p>;
  }

  return (
    <GoogleMap
      mapContainerStyle={{ width: "100%", height: "300px" }}
      center={{ lat: alert.lat, lng: alert.lng }}
      zoom={14}
    >
      <Marker position={{ lat: alert.lat, lng: alert.lng }} />
    </GoogleMap>
  );
}