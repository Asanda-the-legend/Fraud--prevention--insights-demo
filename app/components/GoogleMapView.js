"use client";

import { GoogleMap } from "@react-google-maps/api";
import { useGoogleMaps } from "../utils/googleMapsLoader";

export default function GoogleMapView({ center, children }) {
  const { isLoaded } = useGoogleMaps();

  if (!center || !center.lat || !center.lng) {
    return <p>Invalid map center.</p>;
  }

  if (!isLoaded) return <p>Loading map…</p>;

  return (
    <GoogleMap
      mapContainerStyle={{ width: "100%", height: "400px" }}
      center={center}
      zoom={12}
    >
      {children}
    </GoogleMap>
  );
}