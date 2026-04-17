"use client";

import { useEffect, useRef } from "react";
import { useGoogleMaps } from "../utils/googleMapsLoader";

export default function MapView({ center, zoom = 14 }) {
  const { isLoaded } = useGoogleMaps();
  const mapRef = useRef(null);
  const mapInstanceRef = useRef(null);

  useEffect(() => {
    if (!isLoaded || !mapRef.current) return;

    const { Map } = google.maps;

    // Safe access to AdvancedMarkerElement
    const AdvancedMarkerElement =
      google.maps.marker?.AdvancedMarkerElement || null;

    // Create map instance once
    if (!mapInstanceRef.current) {
      mapInstanceRef.current = new Map(mapRef.current, {
        center,
        zoom,
      });
    }

    // Only create advanced marker if API is available
    if (AdvancedMarkerElement) {
      new AdvancedMarkerElement({
        map: mapInstanceRef.current,
        position: center,
      });
    }

  }, [isLoaded, center, zoom]);

  if (!isLoaded) {
    return <p>Loading map…</p>;
  }

  return (
    <div
      ref={mapRef}
      style={{ width: "100%", height: "400px", borderRadius: "8px" }}
    />
  );
}