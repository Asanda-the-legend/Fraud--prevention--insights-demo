"use client";

import { GoogleMap, Circle } from "@react-google-maps/api";
import { useGoogleMaps } from "../utils/googleMapsLoader";

export default function GoogleMapWithGeofence({ center, radius }) {
  const { isLoaded } = useGoogleMaps();

  if (!center || !center.lat || !center.lng) {
    return <p>Invalid geofence center.</p>;
  }

  if (!isLoaded) return <p>Loading geofence map…</p>;

  return (
    <GoogleMap
      mapContainerStyle={{ width: "100%", height: "400px" }}
      center={center}
      zoom={14}
    >
      <Circle
        center={center}
        radius={radius}
        options={{
          fillColor: "rgba(255,0,0,0.3)",
          strokeColor: "red",
          strokeWeight: 2,
        }}
      />
    </GoogleMap>
  );
}