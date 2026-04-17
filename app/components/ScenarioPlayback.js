"use client";

import { GoogleMap, Marker } from "@react-google-maps/api";
import { useGoogleMaps } from "../utils/googleMapsLoader";
import { useEffect, useState } from "react";

export default function ScenarioPlayback({ path = [] }) {
  const { isLoaded } = useGoogleMaps();
  const [index, setIndex] = useState(0);

  const validPath = path.filter((p) => p.lat && p.lng);

  useEffect(() => {
    if (validPath.length === 0) return;

    const interval = setInterval(() => {
      setIndex((i) => (i + 1) % validPath.length);
    }, 1000);

    return () => clearInterval(interval);
  }, [validPath]);

  if (!isLoaded) return <p>Loading playback…</p>;
  if (validPath.length === 0) return <p>No playback path available.</p>;

  return (
    <GoogleMap
      mapContainerStyle={{ width: "100%", height: "400px" }}
      center={validPath[index]}
      zoom={15}
    >
      <Marker position={validPath[index]} />
    </GoogleMap>
  );
}