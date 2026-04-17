"use client";

import { GoogleMap, Marker, Polyline, LoadScript } from "@react-google-maps/api";
import { useState, useEffect } from "react";

type Location = { lat: number; lng: number };

interface MapViewProps {
  deviceAddress: string;
  claimAddress: string;
}

export default function MapView({ deviceAddress, claimAddress }: MapViewProps) {
  const [deviceLocation, setDeviceLocation] = useState<Location | null>(null);
  const [claimLocation, setClaimLocation] = useState<Location | null>(null);
  const [movingMarker, setMovingMarker] = useState<Location | null>(null);

  const handleApiLoad = () => {
    const geocoder = new google.maps.Geocoder();

    if (deviceAddress) {
      geocoder.geocode({ address: deviceAddress }, (results, status) => {
        if (status === "OK" && results && results[0]) {
          const loc = results[0].geometry.location;
          setDeviceLocation({ lat: loc.lat(), lng: loc.lng() });
          setMovingMarker({ lat: loc.lat(), lng: loc.lng() }); // start marker here
        }
      });
    }

    if (claimAddress) {
      geocoder.geocode({ address: claimAddress }, (results, status) => {
        if (status === "OK" && results && results[0]) {
          const loc = results[0].geometry.location;
          setClaimLocation({ lat: loc.lat(), lng: loc.lng() });
        }
      });
    }
  };

  // Smooth easing animation for moving marker
  useEffect(() => {
    if (deviceLocation && claimLocation) {
      let step = 0;
      const interval = setInterval(() => {
        step += 0.02; // speed
        if (step >= 1) {
          clearInterval(interval);
          setMovingMarker(claimLocation);
        } else {
          // ease-in-out interpolation
          const easedStep = 0.5 - 0.5 * Math.cos(Math.PI * step);
          const lat = deviceLocation.lat + (claimLocation.lat - deviceLocation.lat) * easedStep;
          const lng = deviceLocation.lng + (claimLocation.lng - deviceLocation.lng) * easedStep;
          setMovingMarker({ lat, lng });
        }
      }, 200);
      return () => clearInterval(interval);
    }
  }, [deviceLocation, claimLocation]);

  const center = deviceLocation || { lat: -26.2041, lng: 28.0473 };

  return (
    <LoadScript
      googleMapsApiKey={process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY!}
      onLoad={handleApiLoad}
    >
      <GoogleMap
        mapContainerStyle={{ width: "100%", height: "400px" }}
        center={center}
        zoom={14}
      >
        {deviceLocation && <Marker position={deviceLocation} label="Device" />}
        {claimLocation && <Marker position={claimLocation} label="Claim" />}
        {movingMarker && <Marker position={movingMarker} label="Moving" />}
        {deviceLocation && claimLocation && (
          <Polyline
            path={[deviceLocation, claimLocation]}
            options={{ strokeColor: "blue", strokeWeight: 3 }}
          />
        )}
      </GoogleMap>
    </LoadScript>
  );
}
