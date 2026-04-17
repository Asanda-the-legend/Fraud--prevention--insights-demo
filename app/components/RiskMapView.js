"use client";

import { GoogleMap, Circle } from "@react-google-maps/api";
import { useGoogleMaps } from "../utils/googleMapsLoader";

export default function RiskMapView({ riskZones = [] }) {
  const { isLoaded } = useGoogleMaps();

  if (!isLoaded) return <p>Loading risk map…</p>;

  return (
    <GoogleMap
      mapContainerStyle={{ width: "100%", height: "400px" }}
      center={{ lat: -26.2041, lng: 28.0473 }}
      zoom={10}
    >
      {riskZones.map((zone, i) => (
        <Circle
          key={i}
          center={zone.center}
          radius={zone.radius}
          options={{
            fillColor: zone.color,
            strokeColor: zone.color,
            fillOpacity: 0.25,
          }}
        />
      ))}
    </GoogleMap>
  );
}